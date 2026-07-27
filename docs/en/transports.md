# Capability Status

This page compares exports in `commflow@0.0.1` with the four communication families in the complete user guide, so you can tell which code runs today.

## How To Read This Map

Use this page to understand the product direction, not as a list of runtime APIs already available in `commflow@0.0.1`.

## Current Vs Complete Contract

| Family | Current `0.0.1` state | Complete contract | Use it today? |
| --- | --- | --- | --- |
| `request` | Manifest metadata only | One-shot request/response orchestration with timeout, retry, trace, proxy, and hooks | Use metadata only. Do not import a request client yet. |
| `sse` | Manifest metadata only | Server-to-client event streams | Use metadata only. Runtime support is not released. |
| `rpc` | Manifest metadata only | Procedure-style communication with typed contracts | Use metadata only. Runtime support is not released. |
| `socket` | Manifest metadata only | Long-lived duplex messaging | Use metadata only. Runtime support is not released. |

If you need field-level details for the metadata itself, read [Manifest API](./manifest-api.md).

## Request

The complete request contract targets one-shot request/response flows and covers:

- timeout control
- retry policy
- trace metadata propagation
- proxy selection
- lifecycle hooks

## SSE

`sse` provides server-to-client one-way delivery. It is useful when a service needs to push ordered events without a bidirectional socket.

## RPC

`rpc` provides procedure-style communication focused on typed contracts and transport adapters.

## Socket

`socket` provides long-lived duplex messaging for event-driven coordination, session-aware messages, and realtime flows.

## Current Release Boundary

`commflow@0.0.1` only exposes channel metadata. Run current code from [Current Version Quick Start](./quick-start.md); read [Request](./request.md), [SSE](./sse.md), [RPC](./rpc.md), and [Socket](./socket.md) for the complete workflows.
