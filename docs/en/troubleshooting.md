# Troubleshooting

This page covers the first problems a new `commflow@0.0.1` user is most likely to hit.

## Contents

- [Node.js version](#nodejs-version)
- [Cannot import `commflow`](#cannot-import-commflow)
- [There is no request client export](#there-is-no-request-client-export)
- [Package runtime vs docs site runtime](#package-runtime-vs-docs-site-runtime)
- [Configuration](#configuration)
- [Where to find the full docs](#where-to-find-the-full-docs)

## Node.js Version

The package runtime requirement is Node.js `>=20.0.0`.

If Node is older, upgrade Node before using the package:

```bash
node --version
```

## Cannot Import `commflow`

Check the package is installed in the project where you run the example:

```bash
npm install commflow
```

If you use an ESM file, name it `quick-start.mjs` or set `"type": "module"` in your application `package.json`.

If you use CommonJS, prefer dynamic import:

```js
const { createCommflowManifest } = await import('commflow');
```

## There Is No Request Client Export

That is expected in `commflow@0.0.1`.

The released API is limited to manifest metadata:

- `COMMFLOW_CHANNELS`
- `createCommflowManifest()`
- manifest-related TypeScript types

Request timeout, retry, proxy, hooks, SSE, RPC, and socket runtime clients are planned but not released yet.

## Package Runtime Vs Docs Site Runtime

Using `commflow` in your app requires Node.js `>=20.0.0`.

Building the documentation site uses Rspress and currently requires Node.js `>=20.19.0 || >=22.12.0`. You only need that higher docs-site requirement if you are working on this documentation site.

## Configuration

There is no runtime configuration surface in `commflow@0.0.1` because runtime clients have not shipped yet.

You do not need environment variables, config files, proxy settings, retry policies, or VextJS integration options to use the current manifest API.

## Where To Find The Full Docs

The npm package currently ships `README.md`, `dist`, and `LICENSE`. The full documentation source lives in the GitHub repository under `docs/`.

Start here:

- [Quick Start](./quick-start.md)
- [Manifest API](./manifest-api.md)
- [Transport Map](./transports.md)
- [Request Preview](./request-preview.md)
