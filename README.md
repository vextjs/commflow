# commflow

Framework-agnostic communication orchestration for Node.js request, SSE, RPC, and socket flows, designed with VextJS-first integration in mind.

## Choose Your Path

- **Use the published package:** follow the [Current Release Quick Start](https://devcodex-labs.github.io/commflow/quick-start.html) for APIs available in `commflow@0.0.2`.
- **Explore planned APIs:** open the [Product Guide (Planned APIs)](https://devcodex-labs.github.io/commflow/user-manual.html) or [产品功能手册（规划 API）](https://devcodex-labs.github.io/commflow/zh/user-manual.html) for request, SSE, RPC, socket, configuration, reliability, and VextJS adoption.

The current npm release exposes the manifest API. The user guide documents the complete `commflow` contract separately so current availability and the full product model are never mixed.

## Install

```bash
npm install commflow
```

## Current Release Quick Check

The code below verifies the current published package only. It is not the final request / SSE / RPC / socket usage path.

Create `quick-start.mjs`:

```ts
import {
  COMMFLOW_CHANNELS,
  createCommflowManifest
} from 'commflow';

const manifest = createCommflowManifest();

console.log(JSON.stringify({
  channels: COMMFLOW_CHANNELS,
  primaryIntegration: manifest.primaryIntegration,
  plannedReplacement: manifest.plannedReplacement,
  descriptors: manifest.descriptors.map((item) => ({
    name: item.name,
    streaming: item.streaming,
    bidirectional: item.bidirectional
  }))
}, null, 2));
```

Run it:

```bash
node quick-start.mjs
```

Expected output:

```json
{
  "channels": [
    "request",
    "sse",
    "rpc",
    "socket"
  ],
  "primaryIntegration": "vextjs",
  "plannedReplacement": "vext/app.fetch",
  "descriptors": [
    {
      "name": "request",
      "streaming": false,
      "bidirectional": false
    },
    {
      "name": "sse",
      "streaming": true,
      "bidirectional": false
    },
    {
      "name": "rpc",
      "streaming": true,
      "bidirectional": true
    },
    {
      "name": "socket",
      "streaming": true,
      "bidirectional": true
    }
  ]
}
```

If you see this output, the package is installed correctly and the released manifest API is working.

## Product Guide (Planned APIs)

- Documentation site: [devcodex-labs.github.io/commflow](https://devcodex-labs.github.io/commflow/)
- Product guide (planned APIs): [English](https://devcodex-labs.github.io/commflow/user-manual.html) / [中文](https://devcodex-labs.github.io/commflow/zh/user-manual.html)
- Feature overview: [English](https://devcodex-labs.github.io/commflow/runtime-guides.html) / [中文](https://devcodex-labs.github.io/commflow/zh/runtime-guides.html)
- Request: [English](https://devcodex-labs.github.io/commflow/request.html) / [中文](https://devcodex-labs.github.io/commflow/zh/request.html)
- SSE: [English](https://devcodex-labs.github.io/commflow/sse.html) / [中文](https://devcodex-labs.github.io/commflow/zh/sse.html)
- RPC: [English](https://devcodex-labs.github.io/commflow/rpc.html) / [中文](https://devcodex-labs.github.io/commflow/zh/rpc.html)
- Socket: [English](https://devcodex-labs.github.io/commflow/socket.html) / [中文](https://devcodex-labs.github.io/commflow/zh/socket.html)
- Configuration: [English](https://devcodex-labs.github.io/commflow/configuration.html) / [中文](https://devcodex-labs.github.io/commflow/zh/configuration.html)
- Errors and retries: [English](https://devcodex-labs.github.io/commflow/errors-and-retries.html) / [中文](https://devcodex-labs.github.io/commflow/zh/errors-and-retries.html)
- Documentation map: [English](https://devcodex-labs.github.io/commflow/doc-index.html) / [中文](https://devcodex-labs.github.io/commflow/zh/doc-index.html)
- Changelog: [CHANGELOG.md](./CHANGELOG.md)
- Manifest API reference: [English](https://devcodex-labs.github.io/commflow/manifest-api.html) / [中文](https://devcodex-labs.github.io/commflow/zh/manifest-api.html)
- Troubleshooting: [English](https://devcodex-labs.github.io/commflow/troubleshooting.html) / [中文](https://devcodex-labs.github.io/commflow/zh/troubleshooting.html)

The guide is split by user task rather than project internals. Current release details live under **Current Release 0.0.2**; planned product APIs and unsettled sketches are labeled separately.

## Current Status

`commflow@0.0.2` is a published skeleton package. It currently exposes a manifest API that describes the planned communication surface. Runtime clients for request, SSE, RPC, and socket flows are not released yet.

## Runtime Boundary

- Package runtime: Node.js `>=20.0.0`
- Documentation site build runtime: Node.js `>=20.19.0 || >=22.12.0`
- Current released API: `COMMFLOW_CHANNELS`, `createCommflowManifest()`, and related manifest types
- Complete user contract: request, SSE, RPC, socket, shared configuration, reliability, and VextJS adoption
- Design preview: unsettled request API sketches that are not production imports

## Troubleshooting

- There is no request client export in `commflow@0.0.2`; this is expected.
- No runtime configuration is required yet because runtime clients have not shipped.
- If ESM import fails, use a `.mjs` file or set `"type": "module"` in your application package.
- Package users only need Node.js `>=20.0.0`.
