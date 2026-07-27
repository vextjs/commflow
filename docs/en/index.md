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
      text: Read The User Guide
      link: /user-manual
    - theme: alt
      text: Current Version Quick Start
      link: /quick-start
    - theme: alt
      text: Choose A Communication Style
      link: /runtime-guides

features:
  - title: One communication model
    details: request, SSE, RPC, and socket share a consistent model for targets, context, errors, and reliability.
  - title: Four transport families
    details: The final target covers request, SSE, RPC, and socket, not only the current manifest.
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
| Use the current npm release | [Current Version Quick Start](./quick-start.md) |
| Learn the complete commflow model | [commflow User Guide](./user-manual.md) |
| Choose between four communication styles | [Feature Overview](./runtime-guides.md) |
| Fix an import, version, or call issue | [Troubleshooting](./troubleshooting.md) |

## Complete User Guide

`commflow` uses one framework-agnostic communication layer for one-shot requests, server events, procedure calls, and bidirectional connections. Start with the [commflow User Guide](./user-manual.md), then open [Request](./request.md), [SSE](./sse.md), [RPC](./rpc.md), [Socket](./socket.md), [Configuration](./configuration.md), or [Errors And Retries](./errors-and-retries.md) for the task at hand.

Together these pages form the complete user guide. Each page solves one user task without requiring knowledge of project implementation or documentation maintenance.

## Current Implementation State

`commflow@0.0.1` is a published skeleton package. It exposes a stable project manifest API that describes the planned transport families, but it does not yet ship request, SSE, RPC, or socket runtime clients.

The current package exports:

- `COMMFLOW_CHANNELS`
- `createCommflowManifest()`
- TypeScript types for the transport manifest

There is no runtime configuration surface in `0.0.1`. You do not need environment variables, proxy settings, retry policies, or VextJS options to use the current manifest API. See [Current Version Quick Start](./quick-start.md) for the runnable example and complete status.

## Where To Go Next

- Start with the [commflow User Guide](./user-manual.md) for the complete feature scope and reading path.
- Read [Feature Overview](./runtime-guides.md) to choose request, SSE, RPC, or socket.
- Read [Request](./request.md), [SSE](./sse.md), [RPC](./rpc.md), and [Socket](./socket.md) for each feature.
- Read [Configuration](./configuration.md) for timeout, retry, targets, and hooks.
- Read [Errors And Retries](./errors-and-retries.md) for failure recovery boundaries.
- Read [VextJS Adoption](./vext-integration.md) for compatibility goals and prerequisites.
- Use [Current Version Quick Start](./quick-start.md) for the currently executable API.
- Read [Manifest API](./manifest-api.md) for every released export and field.
- Read [Transport Map](./transports.md) to understand the four communication families.
- Only use [Request Design Draft](./request-preview.md) when evaluating unsettled API sketches.
- Use [Troubleshooting](./troubleshooting.md) if an import, Node version, or preview API expectation fails.
