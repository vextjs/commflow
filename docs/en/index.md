---
pageType: home

hero:
  name: commflow
  text: Communication orchestration for Node.js
  tagline: A framework-agnostic layer for request, SSE, RPC, and socket flows, designed with VextJS-first integration in mind.
  image:
    src: /favicon.svg
    alt: commflow logo
  actions:
    - theme: brand
      text: Current Release Quick Start
      link: /quick-start
    - theme: alt
      text: Product Guide (Planned APIs)
      link: /user-manual
    - theme: alt
      text: Current Capability Status
      link: /transports

features:
  - title: One communication model
    details: request, SSE, RPC, and socket share a consistent model for targets, context, errors, and reliability.
  - title: Four transport families
    details: request, SSE, RPC, and socket are planned product capabilities; the current package only provides the manifest.
  - title: VextJS-first
    details: VextJS is the first target consumer, while commflow core stays framework-agnostic.
  - title: Organized by task
    details: Each communication style, configuration, reliability, troubleshooting, and VextJS adoption has a focused user chapter.
  - title: Node.js library
    details: The package is published as `commflow` and currently targets Node.js 20 or newer.
  - title: Apache-2.0
    details: The project is open source and published under the Apache-2.0 license.
---

## Choose Your Entry Point

| Your goal | Start here |
| --- | --- |
| Use the current npm release | [Current Release Quick Start](./quick-start.md) |
| Inspect released exports | [Manifest API](./manifest-api.md) |
| Check the current versus planned boundary | [Capability Status](./transports.md) |
| Learn the planned complete product model | [Product Guide (Planned APIs)](./user-manual.md) |
| Fix an import, version, or call issue | [Troubleshooting](./troubleshooting.md) |

## Planned Product Guide

`commflow` is designed as one framework-agnostic communication layer for one-shot requests, server events, procedure calls, and bidirectional connections. Start with the [Product Guide (Planned APIs)](./user-manual.md), then open [Request](./request.md), [SSE](./sse.md), [RPC](./rpc.md), [Socket](./socket.md), [Configuration](./configuration.md), or [Errors And Retries](./errors-and-retries.md) for the task at hand.

Together these pages form the final-user product guide. Each page solves one user task, but its runtime APIs are not published by `commflow@0.0.2` and must not be used as current production imports.

## Current Release 0.0.2

`commflow@0.0.2` is a published skeleton package. It exposes a stable project manifest API that describes the planned transport families, but it does not yet ship request, SSE, RPC, or socket runtime clients.

The current package exports:

- `COMMFLOW_CHANNELS`
- `createCommflowManifest()`
- TypeScript types for the transport manifest

There is no runtime configuration surface in `0.0.2`. You do not need environment variables, proxy settings, retry policies, or VextJS options to use the current manifest API. See [Current Release Quick Start](./quick-start.md) for the runnable example and complete status.

## Where To Go Next

- Use [Current Release Quick Start](./quick-start.md) for the currently executable API.
- Read [Manifest API](./manifest-api.md) for every released export and field.
- Read [Transport Map](./transports.md) to understand the four communication families.
- For planned future adoption, read the [Product Guide](./user-manual.md), [Feature Overview](./runtime-guides.md), [Request](./request.md), [SSE](./sse.md), [RPC](./rpc.md), and [Socket](./socket.md).
- Read [Configuration](./configuration.md), [Errors And Retries](./errors-and-retries.md), and [VextJS Adoption](./vext-integration.md) for planned compatibility behavior.
- Only use [Request Design Draft](./request-preview.md) when evaluating unsettled API sketches.
- Use [Troubleshooting](./troubleshooting.md) if an import, Node version, or preview API expectation fails.
