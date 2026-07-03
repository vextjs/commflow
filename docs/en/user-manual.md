# commflow Start Here

> This is the start page for the `commflow` user documentation site. The full usage manual is split across the feature pages in the left sidebar: request, SSE, RPC, socket, VextJS integration, configuration, errors, and troubleshooting each have their own chapter. This page helps you decide where to go first.
> `commflow@0.0.1` currently only ships the manifest API. Runtime usage in this documentation site is documentation-first target behavior for later implementation and validation.

## Contents

- [Page Scope](#page-scope)
- [Feature Overview](#feature-overview)
- [Install And Runtime Requirements](#install-and-runtime-requirements)
- [Choosing A Feature](#choosing-a-feature)
- [Unified Usage Model](#unified-usage-model)
- [Complete Feature Chapters](#complete-feature-chapters)
- [Configuration And Error Handling](#configuration-and-error-handling)
- [VextJS Integration](#vextjs-integration)
- [Current Version Boundary](#current-version-boundary)

## Page Scope

`commflow` addresses scattered server-side communication behavior. Users should not repeatedly rebuild timeout, retry, trace, target, hook, error normalization, and connection cleanup behavior across frameworks and modules. They should use one communication layer for those tasks.

This documentation site covers the full user-facing feature set. This page is the entry point; detailed usage lives in the feature chapters:

| Feature area | User task |
| --- | --- |
| request | Send HTTP requests and manage timeout, retry, headers, targets, and context. |
| SSE | Subscribe to server event streams and handle reconnect, messages, errors, and closing. |
| RPC | Call services by procedure and keep timeout, errors, and future typed contracts consistent. |
| socket | Manage bidirectional long-lived messages, heartbeat, reconnect, listener cleanup, and close. |
| VextJS integration | Use `commflow` as the future `app.fetch` replacement path while keeping the core framework-agnostic. |
| configuration | Understand global options, target options, per-call overrides, and adapter options. |
| errors and retries | Distinguish HTTP responses, timeout, network, abort, hook failure, and retry policy. |

## Feature Overview

| Chapter | Purpose |
| --- | --- |
| [Request Usage](./request.md) | Create a request client, call GET/POST, configure targets, context, and hooks. |
| [SSE Usage](./sse.md) | Subscribe to event streams, handle messages, reconnect, close, and cleanup. |
| [RPC Usage](./rpc.md) | Call procedures, organize contracts, handle call errors, and use targets. |
| [Socket Usage](./socket.md) | Connect, send messages, listen to events, heartbeat, reconnect, and close. |
| [Configuration](./configuration.md) | Choose timeout, retry, headers, targets, contextProvider, and hooks. |
| [Errors And Retries](./errors-and-retries.md) | Decide which failures should retry and which should reach business code. |
| [VextJS Integration](./vext-integration.md) | Understand how `commflow` is intended to integrate with VextJS. |
| [Troubleshooting](./troubleshooting.md) | Fix current-version, import, Node version, and unreleased API expectation issues. |

## Install And Runtime Requirements

```bash
npm install commflow
```

Requirements:

| Item | Requirement |
| --- | --- |
| Node.js | Package runtime target is `>=20.0.0`. |
| Module format | ESM-first. |
| Framework | The core package stays framework-agnostic and does not depend on VextJS. |
| Current package capability | `0.0.1` currently only exposes the manifest API. |

## Choosing A Feature

| If you need to | Use |
| --- | --- |
| Call REST APIs, internal HTTP services, or one-shot requests | request |
| Receive continuous server-to-client events | SSE |
| Call services by procedure name and later add typed contracts | RPC |
| Use long-lived realtime bidirectional messages, rooms, or channels | socket |
| Replace existing VextJS fetch orchestration | VextJS adapter + request core |

## Unified Usage Model

All communication styles should share the same user model:

1. Create a client.
2. Choose a target or default service URL.
3. Configure timeout, retry, headers, context, and hooks.
4. Dispatch a call or establish a connection.
5. Handle responses, events, errors, and cleanup.

```ts
const client = createCommflowRequestClient({
  baseURL: 'https://api.example.com',
  timeout: 5000,
  retry: 2
});
```

SSE, RPC, socket, and the VextJS adapter should reuse the same configuration model where possible while keeping their lifecycle differences explicit.

## Complete Feature Chapters

| Feature | Usage chapter | Core question |
| --- | --- | --- |
| request | [Request Usage](./request.md) | How do I send requests, organize targets, override one call, provide context, and use hooks? |
| SSE | [SSE Usage](./sse.md) | How do I subscribe, parse events, reconnect, close, and avoid subscription leaks? |
| RPC | [RPC Usage](./rpc.md) | How do I call procedures, pass arguments, handle return values, and manage errors? |
| socket | [Socket Usage](./socket.md) | How do I connect, send messages, listen, heartbeat, reconnect, and close? |

## Configuration And Error Handling

Configuration is a core user feature, not an internal implementation detail. Read:

- [Configuration](./configuration.md): option meaning, default layers, target overrides, hook boundaries, and VextJS adapter boundaries.
- [Errors And Retries](./errors-and-retries.md): HTTP status, timeout, network, abort, config, hook failure, and retry strategy.

## VextJS Integration

VextJS is the first target consumer. Users mainly need to know whether existing `app.fetch` timeout, retry, proxy, request context, and hook behavior can migrate cleanly to `commflow` request core. See [VextJS Integration](./vext-integration.md).

## Current Version Boundary

`commflow@0.0.1` is still a skeleton package:

| Capability | Current state | Read |
| --- | --- | --- |
| manifest | Released | [Manifest API](./manifest-api.md) |
| request runtime | Not released | [Request Usage](./request.md) |
| SSE runtime | Not released | [SSE Usage](./sse.md) |
| RPC runtime | Not released | [RPC Usage](./rpc.md) |
| socket runtime | Not released | [Socket Usage](./socket.md) |
| VextJS adapter | Not released | [VextJS Integration](./vext-integration.md) |

Use [Current Package Quick Check](./quick-start.md) to verify the currently executable package. The complete feature documentation is used to guide future implementation, tests, and release validation; it should not be read as `0.0.1` runtime availability.
