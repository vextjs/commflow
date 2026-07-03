# RPC 使用

> 本页是 RPC 功能的用户使用章节。它参考 `vextjs-rpc` 的 router、procedure、typed client、streaming、metadata、resolver 和 VextJS-first 接入模型，说明 `commflow` 后续 RPC runtime 应如何被用户使用。当前 `commflow@0.0.1` 尚未发布 RPC runtime，本页 API 属于文档先行目标。

## 目录导航

- [适用场景](#适用场景)
- [核心概念](#核心概念)
- [定义共享契约](#定义共享契约)
- [调用 unary procedure](#调用-unary-procedure)
- [流式 RPC](#流式-rpc)
- [VextJS 接入](#vextjs-接入)
- [通用客户端](#通用客户端)
- [metadata 与上下文透传](#metadata-与上下文透传)
- [服务发现与负载均衡](#服务发现与负载均衡)
- [重试边界](#重试边界)
- [错误处理](#错误处理)
- [与 request 的区别](#与-request-的区别)

## 适用场景

RPC 适合以“调用服务方法”的方式组织服务间通信：

| 场景 | 是否适合 |
| --- | --- |
| 服务间过程调用 | 适合 |
| 希望共享输入/输出契约并获得类型推导 | 适合 |
| 不想在业务代码里关心 URL 和 HTTP method | 适合 |
| 需要 unary、服务端流、客户端流或双向流 | 适合 |
| 需要统一透传 requestId、traceparent、tenantId | 适合 |
| 需要原生 HTTP Response 语义 | 使用 [Request](./request.md) |
| 长连接双向消息 | 使用 [Socket](./socket.md) |

## 核心概念

| 概念 | 用户理解 |
| --- | --- |
| router | 把多个业务模块组织成一棵 RPC 契约树。 |
| procedure | 一个远端方法，可以是 `query`、`mutation` 或 streaming procedure。 |
| client | 调用方通过 typed client 访问远端 procedure。 |
| handler / adapter | 服务提供方把 router 暴露到 VextJS、Express、Koa、Fastify 或 Node HTTP。 |
| resolver | 决定某个服务名或 procedure 调到哪个地址。 |
| loadBalancer | 在多个 endpoint 中选择一个实例。 |
| metadata | 随调用透传 requestId、traceparent、tenantId 等上下文。 |

## 定义共享契约

RPC 的推荐心智不是手写字符串路径，而是先定义共享 router，再让服务端和客户端共用这份契约。

```ts
import {
  createCommflowRpcRouter,
  mutation,
  query
} from 'commflow';

export const userRpc = createCommflowRpcRouter({
  user: {
    getById: query({
      input: { id: 'string!' },
      output: { id: 'string!', name: 'string!' },
      resolve: async ({ input, ctx }) => {
        return ctx.services.user.findById(input.id);
      }
    }),

    create: mutation({
      input: { name: 'string:1-64!', email: 'email!' },
      output: { id: 'string!' },
      resolve: async ({ input, ctx }) => {
        return ctx.services.user.create(input);
      }
    })
  }
});

export type UserRpc = typeof userRpc;
```

上面的 schema 写法是目标形态示例。实现前需要冻结真实 schema adapter；用户文档的重点是：输入、输出、上下文和 procedure 类型应该在同一份契约里定义。

## 调用 unary procedure

```ts
import {
  createCommflowRpcClient,
  staticResolver
} from 'commflow';
import { userRpc, type UserRpc } from './contracts/user-rpc';

const rpc = createCommflowRpcClient<UserRpc>({
  router: userRpc,
  resolver: staticResolver({
    user: ['https://user-service.internal/rpc']
  }),
  timeout: 5000,
  retry: 1
});

const user = await rpc.user.getById({ id: '42' });
```

推荐把 procedure 按业务域分组：

| 命名方式 | 示例 |
| --- | --- |
| `service.method` | `user.getById` |
| `resource.operation` | `order.cancel` |
| `domain.action` | `billing.createInvoice` |

## 流式 RPC

RPC 不只适合 unary 调用。参考 `vextjs-rpc`，`commflow` 后续 RPC 应区分三类 streaming procedure：

| 类型 | 适用场景 |
| --- | --- |
| `serverStream` | 服务端持续返回日志、进度或订阅结果。 |
| `clientStream` | 客户端持续上传 chunk，服务端最终返回汇总结果。 |
| `bidiStream` | 双向持续收发，例如交互式任务、协作或会话。 |

```ts
import {
  bidiStream,
  createCommflowRpcRouter,
  serverStream
} from 'commflow';

export const streamRpc = createCommflowRpcRouter({
  log: {
    tail: serverStream({
      input: { service: 'string!' },
      chunk: { line: 'string!' },
      resolve: async function* ({ input, ctx, signal }) {
        for await (const line of ctx.logs.tail(input.service, { signal })) {
          yield { line };
        }
      }
    })
  },

  chat: {
    echo: bidiStream({
      input: { roomId: 'string!' },
      chunkIn: { text: 'string!' },
      chunkOut: { text: 'string!' },
      resolve: async function* ({ stream }) {
        for await (const message of stream) {
          yield { text: `echo:${message.text}` };
        }
      }
    })
  }
});
```

客户端消费：

```ts
for await (const chunk of rpc.log.tail({ service: 'user' })) {
  console.log(chunk.line);
}

async function* messages() {
  yield { text: 'hello' };
}

for await (const reply of rpc.chat.echo({ roomId: 'room-1' }, messages())) {
  console.log(reply.text);
}
```

## VextJS 接入

VextJS 是 `commflow` 的首个重点消费者。RPC 的推荐体验应该是一个插件同时完成服务端入口注册和 `app.rpc` 客户端挂载。

```ts
import { commflowRpcPlugin, staticResolver } from 'commflow/vextjs';
import { appRpc } from '../contracts/rpc';

export default commflowRpcPlugin({
  router: appRpc,
  resolver: staticResolver({
    user: ['http://user-service:3000/rpc'],
    order: ['http://order-service:3000/rpc']
  }),
  path: '/rpc',
  createContext: async ({ app, request }) => ({
    app,
    request,
    services: app.services,
    auth: request.user,
    requestId: request.headers['x-request-id'],
    traceparent: request.headers.traceparent
  })
});
```

业务代码中调用：

```ts
export class OrderService {
  constructor(private app: VextApp) {}

  async createOrder(userId: string, items: OrderItem[]) {
    const user = await this.app.rpc.user.getById({ id: userId });
    return this.app.rpc.order.create({ userId: user.id, items });
  }
}
```

默认建议：

- 默认路径使用 `/rpc`，需要隔离内部入口时再改成 `/internal/rpc`。
- 默认复用 VextJS 的 `app.services`、`request.user`、`x-request-id` 和 `traceparent`。
- 默认出站请求复用后续 `commflow` request core，而不是在 RPC 里重新实现 fetch 编排。
- 需要单侧能力时，允许 `server: false` 或 `client: false`。

## 通用客户端

非 VextJS 用户应能直接创建通用 RPC client：

```ts
import {
  createCommflowRpcClient,
  roundRobin,
  staticResolver
} from 'commflow';
import { appRpc, type AppRpc } from './contracts/rpc';

export const rpc = createCommflowRpcClient<AppRpc>({
  router: appRpc,
  resolver: staticResolver({
    user: [
      'http://user-1.internal/rpc',
      'http://user-2.internal/rpc'
    ],
    order: ['http://order.internal/rpc']
  }),
  loadBalancer: roundRobin(),
  timeout: 3000,
  retry: 1,
  metadata: {
    source: 'gateway'
  }
});
```

## metadata 与上下文透传

`metadata` 用来随每次 RPC 调用透传平台上下文：

```ts
const rpc = createCommflowRpcClient<AppRpc>({
  router: appRpc,
  resolver,
  metadata: ({ procedure }) => ({
    requestId: getCurrentRequestId(),
    traceparent: getCurrentTraceparent(),
    tenantId: getCurrentTenantId(),
    source: 'order-service',
    procedure
  })
});
```

边界：

- requestId / traceparent 通常由网关或入口中间件生成。
- `commflow` 负责透传和暴露这些值，不应凭空生成平台 trace。
- 服务端 procedure 可以从 `meta` 或 `ctx` 中读取这些值。

## 服务发现与负载均衡

生产环境通常由 Kubernetes Service、服务网格或网关提供稳定地址；`commflow` RPC 不应该强迫用户使用内置注册中心。

| 场景 | 建议 |
| --- | --- |
| 已有服务网格 | resolver 指向稳定 Service DNS 或 ClusterIP。 |
| 开发环境 | 使用 `staticResolver` 写死一组地址。 |
| 多实例无网格 | 使用 `staticResolver` + `roundRobin` 作为轻量兜底。 |
| 需要注册中心 | 实现 resolver adapter 接入 Nacos、Consul 或内部平台。 |

## 重试边界

RPC 的 retry 不能只看网络错误，还要看 procedure 类型：

| 类型 | 默认重试建议 |
| --- | --- |
| `query` | 可对短暂 transport error 保守重试。 |
| `mutation` | 默认不自动重试，除非用户提供幂等键和显式 retry policy。 |
| `serverStream` | 只在尚未收到首个 chunk 的建链阶段允许重试。 |
| `clientStream` / `bidiStream` | 默认不自动重放，避免重复写入或乱序。 |

## 错误处理

RPC 错误建议分层：

| 错误 | 含义 |
| --- | --- |
| transport error | timeout、network、abort。 |
| protocol error | procedure 不存在、参数不合法。 |
| business error | 服务返回的业务失败。 |
| contract error | 类型契约不匹配。 |

统一错误结构应至少让用户判断：

```ts
{
  code: 'NOT_FOUND',
  message: 'User not found',
  status: 404,
  retryable: false,
  details: { id: '42' }
}
```

服务端可以抛出结构化业务错误：

```ts
throw new CommflowRpcError('NOT_FOUND', 'User not found', {
  status: 404,
  retryable: false,
  details: { id: input.id }
});
```

更多恢复策略见 [错误与重试](./errors-and-retries.md)。

## 与 request 的区别

| 维度 | request | RPC |
| --- | --- | --- |
| 用户心智 | 发 HTTP 请求 | 调用服务过程 |
| 入口 | method + path | typed procedure + input |
| 服务端 | 通常是已有 HTTP API | 需要暴露 router/handler |
| 返回 | `Response` 或封装响应 | 业务结果、stream chunk 或 RPC error |
| 类型契约 | 可选 | 核心能力之一 |
| retry | 主要看 HTTP method / error | 还要看 query/mutation/streaming 类型 |
