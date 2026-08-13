# commflow Product Guide (Planned APIs)

> **Planned APIs:** This guide describes the final user-facing `commflow` contract. request, SSE, RPC, socket, and the VextJS adapter are not published by `commflow@0.0.2` and must not be used as current production imports.
>
> **Runnable today:** Start with [Current Release Quick Start](./quick-start.md) for installation checks and released exports.

## What commflow Helps You Do

`commflow` addresses scattered server-side communication behavior. You do not need to rebuild request timeout, RPC call timeout, SSE reconnect, socket heartbeat, trace propagation, context propagation, error normalization, and resource cleanup across frameworks and modules. One communication layer manages those behaviors.

This page establishes the shared usage model. Detailed operations live in the feature chapters in the left sidebar:

| Feature area | User task |
| --- | --- |
| request | Send HTTP requests and manage timeout, numeric retry, headers, targets, and context. |
| SSE | Subscribe to server event streams and handle Last-Event-ID, reconnect, messages, errors, and closing. |
| RPC | Call services by procedure and manage timeout, metadata, errors, and typed contracts. |
| socket | Manage bidirectional long-lived messages, heartbeat, reconnect, send ordering, listener cleanup, and close. |
| VextJS adoption | Compare existing `app.fetch` behavior, plan a compatible migration, and verify context, proxy, and error semantics. |
| configuration | Understand global options, target options, per-call overrides, and adapter options. |
| errors and retries | Distinguish HTTP responses, timeout, network, aborted, hook failure, retry, and reconnect policy. |

## Feature Overview

| Chapter | Purpose |
| --- | --- |
| [Request](./request.md) | Create a request client, call GET/POST, configure targets, context, and hooks. |
| [SSE](./sse.md) | Subscribe to event streams, handle messages, reconnect, close, and cleanup. |
| [RPC](./rpc.md) | Call procedures, organize contracts, handle call errors, and use targets. |
| [Socket](./socket.md) | Connect, send messages, listen to events, heartbeat, reconnect, and close. |
| [Configuration](./configuration.md) | Distinguish request/RPC timeout and retry from SSE/socket reconnect, headers, targets, metadata, contextProvider, and hooks. |
| [Errors And Retries](./errors-and-retries.md) | Decide which failures should retry, reconnect, reach business code, or stop immediately. |
| [VextJS Adoption](./vext-integration.md) | Compare current `app.fetch` behavior and prepare a compatible adoption path. |
| [Troubleshooting](./troubleshooting.md) | Fix current-version, import, Node version, and unreleased API expectation issues. |

## Install And Runtime Requirements

```bash
npm install commflow
```

Requirements:

| Item | Requirement |
| --- | --- |
| Node.js | Package runtime requirement is `>=20.0.0`. |
| Module format | ESM-first. |
| Framework | The core package stays framework-agnostic and does not depend on VextJS. |
| Current package capability | `0.0.2` currently only exposes the manifest API. |

## Choosing A Feature

| If you need to | Use |
| --- | --- |
| Call REST APIs, internal HTTP services, or one-shot requests | request |
| Receive continuous server-to-client events | SSE |
| Call services by procedure name and share typed contracts | RPC |
| Use long-lived realtime bidirectional messages, rooms, or channels | socket |
| Replace existing VextJS fetch orchestration | VextJS adapter + request core |

## Unified Usage Model

All communication styles share the same context, target, error, and observability model, but they do not force the same option names. request/RPC are calls; SSE/socket are connection lifecycles. SSE/socket recovery is reconnect, not request retry.

1. Create a client.
2. Choose a service URL, target, resolver, or socket URL.
3. Provide context, headers, metadata, or auth.
4. Dispatch a call or establish a connection.
5. Handle responses, events, errors, and cleanup.

> The feature chapters below document planned APIs. To run the current package, use the manifest example in [Current Release Quick Start](./quick-start.md); use the client examples only after their runtime APIs are released.

The configuration guide marks which transports support each capability and why a field is N/A when it does not apply.

## Planned Feature Chapters

| Feature | Usage chapter | Core question |
| --- | --- | --- |
| request | [Request](./request.md) | How do I send requests, organize targets, override one call, provide context, and use hooks? |
| SSE | [SSE](./sse.md) | How do I subscribe, parse events, reconnect, close, and avoid subscription leaks? |
| RPC | [RPC](./rpc.md) | How do I call procedures, pass arguments, handle return values, and manage errors? |
| socket | [Socket](./socket.md) | How do I connect, send messages, listen, heartbeat, reconnect, and close? |

## Configuration And Error Handling

Configuration is a core user feature, not an internal implementation detail. Read:

- [Configuration](./configuration.md): option meaning, default layers, target/resolver overrides, hook boundaries, and VextJS adapter boundaries.
- [Errors And Retries](./errors-and-retries.md): HTTP status, timeout, network, aborted, config, hook failure, and retry/reconnect strategy.

## VextJS Integration

VextJS is the first target consumer. Adoption focuses on preserving existing `app.fetch` timeout, retry, proxy, request context, and hook behavior. See [VextJS Adoption](./vext-integration.md) for prerequisites and the compatibility path.

## Current Release Boundary

`commflow@0.0.2` is still a skeleton package:

| Capability | Current state | Read |
| --- | --- | --- |
| manifest | Released | [Manifest API](./manifest-api.md) |
| request runtime | Not released | [Request](./request.md) |
| SSE runtime | Not released | [SSE](./sse.md) |
| RPC runtime | Not released | [RPC](./rpc.md) |
| socket runtime | Not released | [Socket](./socket.md) |
| VextJS adapter | Not released | [VextJS Adoption](./vext-integration.md) |

When you need runnable code now, start with [Current Release Quick Start](./quick-start.md). When you need the complete product model, continue through the feature chapters in this guide.
