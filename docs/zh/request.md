# Request 使用

> 本页是 request 功能的用户使用章节。它描述开发完成后用户怎样创建 request client、发起请求、配置 target、覆盖单次调用、注入上下文、使用 hook、处理错误。当前 `commflow@0.0.1` 尚未发布 request runtime。

## 目录导航

- [适用场景](#适用场景)
- [创建 client](#创建-client)
- [发送 GET 请求](#发送-get-请求)
- [发送 POST 请求](#发送-post-请求)
- [使用 target 管理多个服务](#使用-target-管理多个服务)
- [单次调用覆盖配置](#单次调用覆盖配置)
- [注入请求上下文](#注入请求上下文)
- [使用生命周期 hook](#使用生命周期-hook)
- [错误处理](#错误处理)
- [与 VextJS 的关系](#与-vextjs-的关系)

## 适用场景

request 适合一次性请求/响应通信：

| 场景 | 是否适合 |
| --- | --- |
| 调用 REST API | 适合 |
| 调用内部 HTTP 服务 | 适合 |
| 需要统一 timeout / retry / headers | 适合 |
| 持续事件流 | 使用 [SSE](./sse.md) |
| 双向实时消息 | 使用 [Socket](./socket.md) |
| 过程式服务调用 | 可考虑 [RPC](./rpc.md) |

## 创建 client

```ts
import { createCommflowRequestClient } from 'commflow';

const request = createCommflowRequestClient({
  baseURL: 'https://api.example.com',
  timeout: 5000,
  retry: 2,
  headers: {
    accept: 'application/json'
  }
});
```

| 配置 | 用户含义 |
| --- | --- |
| `baseURL` | 所有相对路径请求的默认服务地址。 |
| `timeout` | 单次请求最长等待时间。 |
| `retry` | 可重试失败的重试次数或策略。 |
| `headers` | 默认请求头。 |

## 发送 GET 请求

```ts
const response = await request.get('/users/42');

if (!response.ok) {
  return null;
}

const user = await response.json();
```

request 默认保留 `fetch()` 风格：HTTP 4xx/5xx 是响应，不是 transport error。用户应通过 `response.ok`、状态码或项目封装判断业务失败。

## 发送 POST 请求

```ts
const response = await request.post('/orders', {
  productId: 'p-100',
  quantity: 2
});

const order = await response.json();
```

POST、PUT、PATCH、DELETE 这类写操作默认不应随意重试。若业务提供 idempotency key，再启用更积极的 retry。

## 使用 target 管理多个服务

```ts
const request = createCommflowRequestClient({
  targets: [
    {
      name: 'user',
      baseURL: 'https://user.internal',
      timeout: 3000
    },
    {
      name: 'billing',
      baseURL: 'https://billing.internal',
      timeout: 8000,
      retry: 2
    }
  ]
});

const profile = await request.target('user').get('/profiles/42');
const invoice = await request.target('billing').get('/invoices/latest');
```

target 让用户按服务名组织请求，避免业务代码到处拼不同服务地址。

## 单次调用覆盖配置

```ts
await request.post('/orders', order, {
  timeout: 10000,
  retry: 0,
  headers: {
    'x-feature': 'checkout'
  }
});
```

覆盖顺序：

| 来源 | 优先级 |
| --- | --- |
| 单次调用配置 | 最高 |
| target 配置 | 中等 |
| client 默认配置 | 最低 |

## 注入请求上下文

```ts
const request = createCommflowRequestClient({
  contextProvider() {
    return {
      requestId: 'req-123',
      propagatedHeaders: {
        'x-tenant-id': 'tenant-a'
      },
      metadata: {
        source: 'checkout'
      }
    };
  }
});
```

上下文适合放 requestId、tenant、trace metadata 等跨调用信息。业务参数不应塞进上下文，应作为请求 body、query 或 headers 明确传递。

## 使用生命周期 hook

```ts
const request = createCommflowRequestClient({
  hooks: {
    beforeRequest(event) {
      event.headers.set('x-request-source', 'commflow');
    },
    afterResponse(event) {
      console.log(event.request.method, event.response.status, event.durationMs);
    },
    onRetry(event) {
      console.warn('retrying request', event.attempt, event.reason);
    },
    onError(event) {
      console.error('request failed', event.error);
    }
  }
});
```

hook 用于日志、trace、headers 注入和诊断，不建议承载核心业务分支。详细边界见 [配置指南](./configuration.md)。

## 错误处理

```ts
try {
  const response = await request.get('/users/42');

  if (!response.ok) {
    return null;
  }

  return await response.json();
} catch (error) {
  throw error;
}
```

错误模型见 [错误与重试](./errors-and-retries.md)。

## 与 VextJS 的关系

VextJS 替换路径会优先从 request 能力切入：`app.fetch` 里的 timeout、retry、proxy、request context 和 hook 行为应逐步迁移到 `commflow` request core。详见 [VextJS 集成方向](./vext-integration.md)。
