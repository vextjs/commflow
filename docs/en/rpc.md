# RPC Usage

> This page is the user-facing RPC chapter. It uses the `vextjs-rpc` model of routers, procedures, typed clients, streaming, metadata, resolvers, and VextJS-first integration as a reference for how the future `commflow` RPC runtime should be used. `commflow@0.0.1` does not ship RPC runtime yet, so the APIs below are documentation-first target behavior.

## Contents

- [When To Use It](#when-to-use-it)
- [Core Concepts](#core-concepts)
- [Define A Shared Contract](#define-a-shared-contract)
- [Call A Unary Procedure](#call-a-unary-procedure)
- [Streaming RPC](#streaming-rpc)
- [VextJS Integration](#vextjs-integration)
- [Generic Client](#generic-client)
- [Metadata And Context Propagation](#metadata-and-context-propagation)
- [Service Discovery And Load Balancing](#service-discovery-and-load-balancing)
- [Retry Boundaries](#retry-boundaries)
- [Error Handling](#error-handling)
- [Request Versus RPC](#request-versus-rpc)

## When To Use It

RPC fits service-to-service communication organized as method calls:

| Scenario | Fit |
| --- | --- |
| Service-to-service procedure calls | Yes |
| Shared input/output contracts and type inference | Yes |
| Business code should not care about URL and HTTP method | Yes |
| Unary, server stream, client stream, or bidirectional stream calls | Yes |
| Propagating requestId, traceparent, and tenantId consistently | Yes |
| Raw HTTP `Response` semantics | Use [Request](./request.md) |
| Long-lived bidirectional messages | Use [Socket](./socket.md) |

## Core Concepts

| Concept | User model |
| --- | --- |
| router | Organizes business modules into one RPC contract tree. |
| procedure | A remote method, such as `query`, `mutation`, or a streaming procedure. |
| client | Calls remote procedures through a typed client. |
| handler / adapter | Exposes a router through VextJS, Express, Koa, Fastify, or Node HTTP. |
| resolver | Decides which URL a service or procedure should call. |
| loadBalancer | Selects one endpoint from multiple resolved endpoints. |
| metadata | Propagates requestId, traceparent, tenantId, and related context per call. |

## Define A Shared Contract

The recommended RPC model is not hand-written string paths. Define a shared router first, then let server and client code consume the same contract.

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

The schema syntax above is a target-shape example. The actual schema adapter must be frozen during implementation; the user-facing requirement is that input, output, context, and procedure kind live in one shared contract.

## Call A Unary Procedure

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

Group procedures by business domain:

| Pattern | Example |
| --- | --- |
| `service.method` | `user.getById` |
| `resource.operation` | `order.cancel` |
| `domain.action` | `billing.createInvoice` |

## Streaming RPC

RPC should not be limited to unary calls. Following the `vextjs-rpc` model, future `commflow` RPC should distinguish three streaming procedure styles:

| Type | Use case |
| --- | --- |
| `serverStream` | Server continuously returns logs, progress, or subscription results. |
| `clientStream` | Client uploads chunks and the server returns one final result. |
| `bidiStream` | Both sides continuously send and receive chunks, such as sessions or collaboration. |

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

Client-side consumption:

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

## VextJS Integration

VextJS is the first target consumer for `commflow`. The recommended RPC experience should be one plugin that registers the server entry and mounts the client at `app.rpc`.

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

Business code:

```ts
export class OrderService {
  constructor(private app: VextApp) {}

  async createOrder(userId: string, items: OrderItem[]) {
    const user = await this.app.rpc.user.getById({ id: userId });
    return this.app.rpc.order.create({ userId: user.id, items });
  }
}
```

Default guidance:

- Use `/rpc` as the default path, and switch to `/internal/rpc` only when the entry must be isolated.
- Reuse VextJS `app.services`, `request.user`, `x-request-id`, and `traceparent`.
- Use the future `commflow` request core for outbound transport instead of reimplementing fetch orchestration in RPC.
- Allow `server: false` or `client: false` when only one side is needed.

## Generic Client

Non-VextJS users should be able to create a standalone RPC client:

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

## Metadata And Context Propagation

`metadata` carries platform context with every RPC call:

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

Boundaries:

- requestId and traceparent are usually generated by a gateway or entry middleware.
- `commflow` should propagate and expose these values, not invent platform tracing.
- Server procedures can read them from `meta` or `ctx`.

## Service Discovery And Load Balancing

Production deployments usually rely on Kubernetes Services, a service mesh, or a gateway for stable addresses. `commflow` RPC should not force an internal registry on users.

| Scenario | Recommendation |
| --- | --- |
| Existing service mesh | Resolve to stable Service DNS or ClusterIP. |
| Development | Use `staticResolver` with a fixed list of URLs. |
| Multiple instances without mesh | Use `staticResolver` + `roundRobin` as a lightweight fallback. |
| Registry needed | Implement a resolver adapter for Nacos, Consul, or an internal platform. |

## Retry Boundaries

RPC retry decisions must consider the procedure kind, not only network errors:

| Kind | Default retry guidance |
| --- | --- |
| `query` | Conservative retry for transient transport errors is acceptable. |
| `mutation` | Do not retry automatically unless the user provides idempotency and an explicit retry policy. |
| `serverStream` | Retry only during connection setup before the first chunk arrives. |
| `clientStream` / `bidiStream` | Do not replay automatically by default, to avoid duplicate writes or ordering issues. |

## Error Handling

RPC errors should be layered:

| Error | Meaning |
| --- | --- |
| transport error | timeout, network, abort. |
| protocol error | unknown procedure or invalid arguments. |
| business error | service returned a business failure. |
| contract error | type contract mismatch. |

The unified error shape should let users decide what happened:

```ts
{
  code: 'NOT_FOUND',
  message: 'User not found',
  status: 404,
  retryable: false,
  details: { id: '42' }
}
```

Server procedures can throw structured business errors:

```ts
throw new CommflowRpcError('NOT_FOUND', 'User not found', {
  status: 404,
  retryable: false,
  details: { id: input.id }
});
```

See [Errors And Retries](./errors-and-retries.md) for recovery strategy.

## Request Versus RPC

| Dimension | request | RPC |
| --- | --- | --- |
| User model | Send HTTP request | Call service procedure |
| Entry | method + path | typed procedure + input |
| Server side | usually an existing HTTP API | exposes router/handler |
| Return | `Response` or wrapped response | business result, stream chunk, or RPC error |
| Type contract | optional | one of the core capabilities |
| retry | mostly method/error based | also depends on query/mutation/streaming kind |
