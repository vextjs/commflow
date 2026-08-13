# Feature Overview

> **Planned product guide:** Choose request, SSE, RPC, or socket by the communication task you need to complete. `commflow@0.0.2` only provides the manifest API; runnable APIs are listed separately in [Current Release Quick Start](./quick-start.md).

## Feature Matrix

| Feature | Communication model | User entry | Main capabilities |
| --- | --- | --- | --- |
| request | one-shot request/response | [Request](./request.md) | HTTP calls, timeout, numeric retry, targets, headers, context, hooks. |
| SSE | server-to-client event stream | [SSE](./sse.md) | Subscribe, handle messages, reconnect, close, cleanup. |
| RPC | procedure call | [RPC](./rpc.md) | Procedure calls, arguments, returns, resolver, metadata, typed contracts. |
| socket | long-lived bidirectional messages | [Socket](./socket.md) | connect, send, on, heartbeat, reconnect, backpressure, close. |
| VextJS adapter | framework integration | [VextJS Adoption](./vext-integration.md) | Compare `app.fetch` behavior and verify a compatible migration. |

## Choose By Scenario

| User scenario | Recommended feature | Reason |
| --- | --- | --- |
| Call REST APIs or internal HTTP services | request | Keeps HTTP semantics and fits one-shot calls. |
| Subscribe to job progress, notifications, state updates | SSE | One-way event streams are simple and stable. |
| Call services by procedure name | RPC | Business code can focus on procedure instead of URL/method. |
| Chat, rooms, realtime collaboration | socket | Needs bidirectional long-lived events. |
| Replace VextJS fetch orchestration | request + VextJS adapter | request is the first shared communication core. |

## Shared Capability Truth Matrix

| Capability | request | SSE | RPC | socket | User meaning |
| --- | --- | --- | --- | --- | --- |
| Service address | `baseURL` / `target` | `baseURL` + topic/path | `resolver` / endpoint | `url` | Names differ, but every transport must locate a service. |
| timeout | Per-request timeout | connect or first-message timeout | Per-procedure timeout | connect/heartbeat timeout | SSE/socket do not treat the whole connection as one request timeout. |
| retry / reconnect | numeric `retry` + `retryDelay` | `reconnect` policy | retry by procedure kind | `reconnect` policy | request/RPC retry calls; SSE/socket reconnect connections. |
| headers / auth | HTTP headers | headers or token provider | metadata / headers | auth provider | Long-lived auth needs refresh and reconnect handling. |
| context / metadata | `contextProvider` | subscription metadata, Last-Event-ID | per-call metadata | connection metadata | requestId/trace are propagated, not invented by the core. |
| hooks / events | `beforeRequest` hooks and observers | open/message/error/reconnect/close | invoke/stream/error hooks | connect/message/drain/reconnect/close | Lifecycle events remain protocol-specific. |
| structured error | `timeout/network/aborted/config/hook` | connection, parse, reconnect exhausted | transport/protocol/business/contract | network, auth, protocol, manual close | Error kinds must guide retry, reconnect, or stop behavior. |

## Transport Scenario Coverage Matrix

| Transport | Trigger | Execute | State | Failure | Recovery | Observe |
| --- | --- | --- | --- | --- | --- | --- |
| request | call method/path | return `Response` or throw structured error | pending / fulfilled / failed / aborted | HTTP failure, timeout, network, config, hook | idempotent retry or business fallback | hooks, duration, requestId |
| SSE | subscribe topic/path | continuously consume events | connecting / open / reconnecting / closed / failed | disconnect, 401, parse failure, reconnect exhausted | Last-Event-ID + reconnect | open/message/error/reconnect/close |
| RPC | call procedure | return result or stream chunk | pending / streaming / fulfilled / failed / cancelled | transport, protocol, business, contract | cautious query retry; streams do not replay by default | procedure, metadata, retry, duration |
| socket | explicit connect | send/on bidirectional messages | connecting / open / reconnecting / closing / closed | network, auth, protocol, backpressure, ordering | reconnect, resubscribe, queue handling | connect/message/drain/reconnect/close |

## Chapter Entry Points

1. Guide entry: [Product Guide (Planned APIs)](./user-manual.md)
2. HTTP calls: [Request](./request.md)
3. Server events: [SSE](./sse.md)
4. Procedure calls: [RPC](./rpc.md)
5. Long-lived messages: [Socket](./socket.md)
6. Configuration: [Configuration](./configuration.md)
7. Error recovery: [Errors And Retries](./errors-and-retries.md)
8. VextJS: [VextJS Adoption](./vext-integration.md)

## Current Release Boundary

`commflow@0.0.2` currently only provides the manifest API. Run the current release with [Current Release Quick Start](./quick-start.md), and look up exports in [Manifest API](./manifest-api.md).
