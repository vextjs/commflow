# Feature Overview

> This page is the feature map for the `commflow` user documentation site. It helps users choose request, SSE, RPC, or socket by communication scenario and then enter the complete usage chapter. `commflow@0.0.1` does not ship runtime clients yet.

## Contents

- [Feature Matrix](#feature-matrix)
- [Choose By Scenario](#choose-by-scenario)
- [Shared Capabilities](#shared-capabilities)
- [Chapter Entry Points](#chapter-entry-points)
- [Current Version Boundary](#current-version-boundary)

## Feature Matrix

| Feature | Communication model | User entry | Main capabilities |
| --- | --- | --- | --- |
| request | one-shot request/response | [Request Usage](./request.md) | HTTP calls, timeout, retry, targets, headers, context, hooks. |
| SSE | server-to-client event stream | [SSE Usage](./sse.md) | Subscribe, handle messages, reconnect, close, cleanup. |
| RPC | procedure call | [RPC Usage](./rpc.md) | Procedure calls, arguments, returns, targets, typed contract extension. |
| socket | long-lived bidirectional messages | [Socket Usage](./socket.md) | connect, send, on, heartbeat, reconnect, close. |
| VextJS adapter | framework integration | [VextJS Integration](./vext-integration.md) | Replace `app.fetch` while keeping the core framework-agnostic. |

## Choose By Scenario

| User scenario | Recommended feature | Reason |
| --- | --- | --- |
| Call REST APIs or internal HTTP services | request | Keeps HTTP semantics and fits one-shot calls. |
| Subscribe to job progress, notifications, state updates | SSE | One-way event streams are simple and stable. |
| Call services by procedure name | RPC | Business code can focus on procedure instead of URL/method. |
| Chat, rooms, realtime collaboration | socket | Needs bidirectional long-lived events. |
| Replace VextJS fetch orchestration | request + VextJS adapter | request is the first shared communication core. |

## Shared Capabilities

These capabilities should stay consistent across request, SSE, RPC, and socket where possible:

| Capability | User value | Details |
| --- | --- | --- |
| timeout | Control wait time for calls or connections | [Configuration](./configuration.md) |
| retry / reconnect | Recover from short failures and network breaks | [Errors And Retries](./errors-and-retries.md) |
| target | Named entry for multiple backend services | [Configuration](./configuration.md) |
| context | Propagate requestId, tenant, trace metadata | [Configuration](./configuration.md) |
| hooks | Logs, traces, header injection, diagnostics | [Configuration](./configuration.md) |
| structured error | Distinguish HTTP, timeout, network, abort, hook failure | [Errors And Retries](./errors-and-retries.md) |

## Chapter Entry Points

1. Start here: [commflow Start Here](./user-manual.md)
2. HTTP calls: [Request Usage](./request.md)
3. Server events: [SSE Usage](./sse.md)
4. Procedure calls: [RPC Usage](./rpc.md)
5. Long-lived messages: [Socket Usage](./socket.md)
6. Configuration: [Configuration](./configuration.md)
7. Error recovery: [Errors And Retries](./errors-and-retries.md)
8. VextJS: [VextJS Integration](./vext-integration.md)

## Current Version Boundary

`commflow@0.0.1` currently only executes the manifest API. Complete feature pages are documentation-first user documentation targets, not released runtime claims. Current package verification lives in [Current Package Quick Check](./quick-start.md), and released fields live in [Manifest API](./manifest-api.md).
