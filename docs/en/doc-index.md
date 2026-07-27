# Documentation Index

This page organizes the complete `commflow` user documentation by feature and helps users quickly find usage instructions for each feature.

## Get Started

| Page | When to read |
| --- | --- |
| [commflow User Guide](./user-manual.md) | Understand the full feature scope, feature selection, unified usage model, current version boundary, and which feature page to read first. |
| [Feature Overview](./runtime-guides.md) | Choose request, SSE, RPC, socket, or VextJS adapter by scenario. |

## Core Communication Features

| Page | When to read |
| --- | --- |
| [Request](./request.md) | Send HTTP requests and configure timeout/retry, targets, context, and hooks. |
| [SSE](./sse.md) | Subscribe to server events, handle messages, reconnect, close, and cleanup. |
| [RPC](./rpc.md) | Call services by procedure, pass arguments, handle returns, and use typed contracts. |
| [Socket](./socket.md) | Establish long-lived connections, send messages, listen, heartbeat, reconnect, and close. |

## Configuration And Errors

| Page | When to read |
| --- | --- |
| [Configuration](./configuration.md) | Look up timeout, retry, headers, targets, contextProvider, and hooks. |
| [Errors And Retries](./errors-and-retries.md) | Understand HTTP status, timeout, network, aborted, hook failure, retry, and reconnect boundaries. |
| [Troubleshooting](./troubleshooting.md) | Fix current-version, import, Node version, and unreleased API expectation issues. |

## VextJS Integration

| Page | When to read |
| --- | --- |
| [VextJS Adoption](./vext-integration.md) | Review `app.fetch` capability mapping, prerequisites, and compatibility verification. |

## Current Version And Reference

| Page | When to read |
| --- | --- |
| [Current Version Quick Start](./quick-start.md) | Verify the currently executable `commflow@0.0.1` manifest API. |
| [Manifest API](./manifest-api.md) | Look up currently released exports, fields, and descriptor values. |
| [Transport Map](./transports.md) | Understand the four channel families exposed by the manifest. |
| [Request Design Draft](./request-preview.md) | Review unsettled request API sketches; the complete user contract lives in [Request](./request.md). |

## Recommended Reading Order

1. [commflow User Guide](./user-manual.md)
2. [Feature Overview](./runtime-guides.md)
3. [Request](./request.md)
4. [SSE](./sse.md)
5. [RPC](./rpc.md)
6. [Socket](./socket.md)
7. [Configuration](./configuration.md)
8. [Errors And Retries](./errors-and-retries.md)
9. [VextJS Adoption](./vext-integration.md)
10. [Troubleshooting](./troubleshooting.md)
11. [Current Version Quick Start](./quick-start.md)
12. [Manifest API](./manifest-api.md)
