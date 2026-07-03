# Documentation Index

This page organizes the complete `commflow` user documentation by feature and helps users quickly find usage instructions for each feature.

## Contents

- [Get Started](#get-started)
- [Core Communication Features](#core-communication-features)
- [Configuration And Errors](#configuration-and-errors)
- [VextJS Integration](#vextjs-integration)
- [Current Version And Reference](#current-version-and-reference)
- [Recommended Reading Order](#recommended-reading-order)

## Get Started

| Page | When to read |
| --- | --- |
| [commflow Start Here](./user-manual.md) | Understand the full feature scope, feature selection, unified usage model, current version boundary, and which feature page to read first. |
| [Feature Overview](./runtime-guides.md) | Choose request, SSE, RPC, socket, or VextJS adapter by scenario. |

## Core Communication Features

| Page | When to read |
| --- | --- |
| [Request Usage](./request.md) | Send HTTP requests and configure timeout/retry, targets, context, and hooks. |
| [SSE Usage](./sse.md) | Subscribe to server events, handle messages, reconnect, close, and cleanup. |
| [RPC Usage](./rpc.md) | Call services by procedure, pass arguments, handle returns, and use typed contracts. |
| [Socket Usage](./socket.md) | Establish long-lived connections, send messages, listen, heartbeat, reconnect, and close. |

## Configuration And Errors

| Page | When to read |
| --- | --- |
| [Configuration](./configuration.md) | Look up timeout, retry, headers, targets, contextProvider, and hooks. |
| [Errors And Retries](./errors-and-retries.md) | Understand HTTP status, timeout, network, abort, hook failure, and retry boundaries. |
| [Troubleshooting](./troubleshooting.md) | Fix current-version, import, Node version, and unreleased API expectation issues. |

## VextJS Integration

| Page | When to read |
| --- | --- |
| [VextJS Integration](./vext-integration.md) | Understand how `commflow` is intended to carry the VextJS `app.fetch` replacement path. |

## Current Version And Reference

| Page | When to read |
| --- | --- |
| [Current Package Quick Check](./quick-start.md) | Verify the currently executable `commflow@0.0.1` manifest API. |
| [Manifest API](./manifest-api.md) | Look up currently released exports, fields, and descriptor values. |
| [Transport Map](./transports.md) | Understand the four channel families exposed by the manifest. |
| [Request Preview](./request-preview.md) | Read early request runtime preview material; formal usage lives in [Request Usage](./request.md). |

## Recommended Reading Order

1. [commflow Start Here](./user-manual.md)
2. [Feature Overview](./runtime-guides.md)
3. [Request Usage](./request.md)
4. [SSE Usage](./sse.md)
5. [RPC Usage](./rpc.md)
6. [Socket Usage](./socket.md)
7. [Configuration](./configuration.md)
8. [Errors And Retries](./errors-and-retries.md)
9. [VextJS Integration](./vext-integration.md)
10. [Troubleshooting](./troubleshooting.md)
11. [Current Package Quick Check](./quick-start.md)
12. [Manifest API](./manifest-api.md)
