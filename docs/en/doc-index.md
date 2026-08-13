# Documentation Index

This page separates the user path for what runs today from the path for planned product APIs, so you can verify the release before reading complete future workflows.

## Current Release 0.0.2

| Page | When to read |
| --- | --- |
| [Current Release Quick Start](./quick-start.md) | Install and run the currently released manifest API. |
| [Manifest API](./manifest-api.md) | Look up released exports, fields, and descriptor values. |
| [Transport Map](./transports.md) | Check the boundary between the manifest and planned runtimes. |
| [Troubleshooting](./troubleshooting.md) | Fix current-version, import, Node version, and unreleased API expectation issues. |

## Planned APIs: Product Guide

| Page | When to read |
| --- | --- |
| [Product Guide (Planned APIs)](./user-manual.md) | Understand the planned complete feature scope, unified model, and feature choice. |
| [Feature Overview](./runtime-guides.md) | Choose request, SSE, RPC, socket, or VextJS adapter for future adoption. |

## Planned APIs: Core Communication Features

| Page | When to read |
| --- | --- |
| [Request](./request.md) | Send HTTP requests and configure timeout/retry, targets, context, and hooks. |
| [SSE](./sse.md) | Subscribe to server events, handle messages, reconnect, close, and cleanup. |
| [RPC](./rpc.md) | Call services by procedure, pass arguments, handle returns, and use typed contracts. |
| [Socket](./socket.md) | Establish long-lived connections, send messages, listen, heartbeat, reconnect, and close. |

## Planned APIs: Configuration And Errors

| Page | When to read |
| --- | --- |
| [Configuration](./configuration.md) | Look up timeout, retry, headers, targets, contextProvider, and hooks. |
| [Errors And Retries](./errors-and-retries.md) | Understand HTTP status, timeout, network, aborted, hook failure, retry, and reconnect boundaries. |

## VextJS: Current Option & Planned Adoption

| Page | When to read |
| --- | --- |
| [VextJS Adoption](./vext-integration.md) | Use `app.fetch.create()` + `app.extend()` for a client today and review the planned adapter compatibility path. |

## Design Preview

| Page | When to read |
| --- | --- |
| [Request Design Draft](./request-preview.md) | Review unsettled request API sketches; the planned product guide lives in [Request](./request.md). |

## Recommended Reading Order

1. [Current Release Quick Start](./quick-start.md)
2. [Manifest API](./manifest-api.md)
3. [Transport Map](./transports.md)
4. [Troubleshooting](./troubleshooting.md)
5. [Product Guide (Planned APIs)](./user-manual.md)
6. [Feature Overview](./runtime-guides.md)
7. [Request](./request.md)
8. [SSE](./sse.md)
9. [RPC](./rpc.md)
10. [Socket](./socket.md)
11. [Configuration](./configuration.md)
12. [Errors And Retries](./errors-and-retries.md)
13. [VextJS Adoption](./vext-integration.md)
