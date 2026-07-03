# commflow

Framework-agnostic communication orchestration for Node.js request, SSE, RPC, and socket flows, designed with VextJS-first integration in mind.

## Contents

- [Documentation-first target](#documentation-first-target)
- [Install](#install)
- [Current package quick check](#current-package-quick-check)
- [Documentation](#documentation)
- [Current status](#current-status)
- [Runtime boundary](#runtime-boundary)
- [Troubleshooting](#troubleshooting)
- [Development](#development)

## Documentation-First Target

`commflow` is documented as a complete user documentation site before runtime implementation. The docs cover every intended user-facing feature, and later implementation, tests, release notes, and VextJS integration should match that documentation.

Start here:

- Start here: [docs/en/user-manual.md](./docs/en/user-manual.md) / [docs/zh/user-manual.md](./docs/zh/user-manual.md)
- Feature overview: [docs/en/runtime-guides.md](./docs/en/runtime-guides.md) / [docs/zh/runtime-guides.md](./docs/zh/runtime-guides.md)
- Request usage: [docs/en/request.md](./docs/en/request.md) / [docs/zh/request.md](./docs/zh/request.md)
- SSE usage: [docs/en/sse.md](./docs/en/sse.md) / [docs/zh/sse.md](./docs/zh/sse.md)
- RPC usage: [docs/en/rpc.md](./docs/en/rpc.md) / [docs/zh/rpc.md](./docs/zh/rpc.md)
- Socket usage: [docs/en/socket.md](./docs/en/socket.md) / [docs/zh/socket.md](./docs/zh/socket.md)
- Configuration: [docs/en/configuration.md](./docs/en/configuration.md) / [docs/zh/configuration.md](./docs/zh/configuration.md)
- Errors and retries: [docs/en/errors-and-retries.md](./docs/en/errors-and-retries.md) / [docs/zh/errors-and-retries.md](./docs/zh/errors-and-retries.md)
- Documentation index: [docs/en/doc-index.md](./docs/en/doc-index.md) / [docs/zh/doc-index.md](./docs/zh/doc-index.md)

## Install

```bash
npm install commflow
```

## Current Package Quick Check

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

## Documentation

- Full English docs source: [docs/en/index.md](./docs/en/index.md)
- Full Chinese docs source: [docs/zh/index.md](./docs/zh/index.md)
- Start here: [docs/en/user-manual.md](./docs/en/user-manual.md) / [docs/zh/user-manual.md](./docs/zh/user-manual.md)
- Feature overview: [docs/en/runtime-guides.md](./docs/en/runtime-guides.md) / [docs/zh/runtime-guides.md](./docs/zh/runtime-guides.md)
- Request usage: [docs/en/request.md](./docs/en/request.md) / [docs/zh/request.md](./docs/zh/request.md)
- SSE usage: [docs/en/sse.md](./docs/en/sse.md) / [docs/zh/sse.md](./docs/zh/sse.md)
- RPC usage: [docs/en/rpc.md](./docs/en/rpc.md) / [docs/zh/rpc.md](./docs/zh/rpc.md)
- Socket usage: [docs/en/socket.md](./docs/en/socket.md) / [docs/zh/socket.md](./docs/zh/socket.md)
- Configuration: [docs/en/configuration.md](./docs/en/configuration.md) / [docs/zh/configuration.md](./docs/zh/configuration.md)
- Errors and retries: [docs/en/errors-and-retries.md](./docs/en/errors-and-retries.md) / [docs/zh/errors-and-retries.md](./docs/zh/errors-and-retries.md)
- Documentation map: [docs/en/doc-index.md](./docs/en/doc-index.md) / [docs/zh/doc-index.md](./docs/zh/doc-index.md)
- Manifest API reference: [docs/en/manifest-api.md](./docs/en/manifest-api.md) / [docs/zh/manifest-api.md](./docs/zh/manifest-api.md)
- Troubleshooting: [docs/en/troubleshooting.md](./docs/en/troubleshooting.md) / [docs/zh/troubleshooting.md](./docs/zh/troubleshooting.md)

The documentation site is one complete user documentation site split by feature. It covers request, SSE, RPC, socket, VextJS integration, configuration, errors, and troubleshooting. The current npm package still only ships the manifest API until runtime implementation, tests, and release notes exist.

The npm package currently ships `README.md`, `dist`, and `LICENSE`. The complete documentation source is in the GitHub repository under `docs/`.

## Current Status

`commflow@0.0.1` is a published skeleton package. It currently exposes a manifest API that describes the planned communication surface. Runtime clients for request, SSE, RPC, and socket flows are not released yet.

## Runtime Boundary

- Package runtime: Node.js `>=20.0.0`
- Documentation site build runtime: Node.js `>=20.19.0 || >=22.12.0`
- Current released API: `COMMFLOW_CHANNELS`, `createCommflowManifest()`, and related manifest types
- Preview only: request timeout, retry, proxy, hooks, VextJS replacement path

## Troubleshooting

- There is no request client export in `commflow@0.0.1`; this is expected.
- No runtime configuration is required yet because runtime clients have not shipped.
- If ESM import fails, use a `.mjs` file or set `"type": "module"` in your application package.
- If you maintain the docs site, use Node.js `>=20.19.0 || >=22.12.0`; package users only need Node.js `>=20.0.0`.

## Development

```bash
npm install
npm run docs:install
npm run typecheck
npm test
npm run docs:build
```

The documentation site lives in [website](./website) and reads content from [docs](./docs).
