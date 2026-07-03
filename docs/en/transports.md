# Transport Map

`commflow` is designed around four communication families. The current package exposes them as manifest data, and future releases will turn them into runtime modules.

## Contents

- [How to read this map](#how-to-read-this-map)
- [Current vs planned](#current-vs-planned)
- [Request](#request)
- [SSE](#sse)
- [RPC](#rpc)
- [Socket](#socket)
- [Current release boundary](#current-release-boundary)

## How To Read This Map

Use this page to understand the product direction, not as a list of runtime APIs already available in `commflow@0.0.1`.

## Current Vs Planned

| Family | Current `0.0.1` state | Planned runtime direction | Use it today? |
| --- | --- | --- | --- |
| `request` | Manifest metadata only | One-shot request/response orchestration with timeout, retry, trace, proxy, and hooks | Use metadata only. Do not import a request client yet. |
| `sse` | Manifest metadata only | Server-to-client event streams | Use metadata only. Runtime support is not released. |
| `rpc` | Manifest metadata only | Procedure-style communication with typed contracts | Use metadata only. Runtime support is not released. |
| `socket` | Manifest metadata only | Long-lived duplex messaging | Use metadata only. Runtime support is not released. |

If you need field-level details for the metadata itself, read [Manifest API](./manifest-api.md).

## Request

`request` is the first planned runtime path. It targets one-shot request/response flows and is expected to cover:

- timeout control
- retry policy
- trace metadata propagation
- proxy selection
- lifecycle hooks

## SSE

`sse` is the planned server-to-client streaming family for one-way delivery. It is useful when a service needs to push ordered events without a bidirectional socket.

## RPC

`rpc` is the planned procedure-style communication family. It is expected to focus on typed contracts and transport adapters.

## Socket

`socket` is the planned long-lived duplex messaging family. It is intended for event-driven coordination, session-aware messages, and realtime flows.

## Current Release Boundary

`commflow@0.0.1` only exposes channel metadata. Runtime clients for these families will arrive in later releases.
