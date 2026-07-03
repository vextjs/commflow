# Manifest API

`commflow@0.0.1` currently exposes a manifest API. The manifest describes the planned communication surface, but it is not a request, SSE, RPC, or socket runtime client.

## Contents

- [Import](#import)
- [Exports](#exports)
- [Manifest fields](#manifest-fields)
- [Channel descriptor fields](#channel-descriptor-fields)
- [Current descriptor values](#current-descriptor-values)
- [What this API does not do](#what-this-api-does-not-do)

## Import

```ts
import {
  COMMFLOW_CHANNELS,
  createCommflowManifest
} from 'commflow';

const manifest = createCommflowManifest();
```

## Exports

| Export | Type | Meaning |
| --- | --- | --- |
| `COMMFLOW_CHANNELS` | readonly channel array | The four planned communication families: `request`, `sse`, `rpc`, and `socket`. |
| `createCommflowManifest()` | function | Returns a fresh manifest object that describes the current package direction. |
| `default` | function | The same function as `createCommflowManifest()`. |
| `CommflowChannel` | TypeScript type | Union of the channel names in `COMMFLOW_CHANNELS`. |
| `CommflowChannelDescriptor` | TypeScript interface | Field shape for each channel descriptor. |
| `CommflowManifest` | TypeScript interface | Field shape for the full manifest object. |

## Manifest Fields

| Field | Current value | Meaning |
| --- | --- | --- |
| `name` | `commflow` | Package identity. |
| `focus` | `framework-agnostic` | Core package direction: avoid binding the core to one framework. |
| `primaryIntegration` | `vextjs` | First intended integration target. |
| `plannedReplacement` | `vext/app.fetch` | Planned VextJS request path to replace after a real request runtime exists. |
| `channels` | `['request', 'sse', 'rpc', 'socket']` | Stable channel names exposed by the manifest. |
| `descriptors` | channel descriptor array | Human-readable metadata for each planned communication family. |

Treat the manifest as descriptive metadata. It is useful for documentation, probes, demos, and early integration planning.

## Channel Descriptor Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `name` | `CommflowChannel` | Channel name. |
| `streaming` | `boolean` | Whether the channel family is expected to involve a stream or long-running message flow. |
| `bidirectional` | `boolean` | Whether the planned channel can send messages in both directions. |
| `primaryUse` | `string` | A short description of the planned use case. |

## Current Descriptor Values

| Channel | `streaming` | `bidirectional` | Primary use |
| --- | --- | --- | --- |
| `request` | `false` | `false` | Outbound HTTP request orchestration with timeout, retry, tracing, and proxy hooks. |
| `sse` | `true` | `false` | Server-sent event streams for one-way realtime delivery with shared lifecycle control. |
| `rpc` | `true` | `true` | Procedure-style service-to-service communication with typed contracts and transport adapters. |
| `socket` | `true` | `true` | Long-lived duplex channels for event-driven coordination and session-aware message exchange. |

## What This API Does Not Do

`commflow@0.0.1` does not yet ship runtime clients. That means there is currently no supported import for:

- request execution
- timeout or retry policies
- proxy selection
- lifecycle hooks
- SSE, RPC, or socket adapters

If you need the planned request runtime, read [Request Preview](./request-preview.md) as design direction only. Do not use preview names as production imports until a release note marks them as released.
