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
      text: Start Here
      link: /user-manual
    - theme: alt
      text: Feature Overview
      link: /runtime-guides
    - theme: alt
      text: Documentation Index
      link: /doc-index

features:
  - title: Documentation first
    details: The user documentation site freezes every feature usage path before implementation, tests, and VextJS replacement work.
  - title: Four transport families
    details: The final target covers request, SSE, RPC, and socket, not only the current manifest.
  - title: VextJS-first
    details: VextJS is the first target consumer, while commflow core stays framework-agnostic.
  - title: Complete feature chapters
    details: Request, SSE, RPC, Socket, configuration, errors, troubleshooting, and VextJS integration all have user-facing chapters.
  - title: Node.js library
    details: The package is published as `commflow` and currently targets Node.js 20 or newer.
  - title: Apache-2.0
    details: The project is open source and published under the Apache-2.0 license.
---

## Contents

- [Complete User Documentation Site](#complete-user-documentation-site)
- [Current implementation state](#current-implementation-state)
- [Where to go next](#where-to-go-next)

## Complete User Documentation Site

The documentation site is the complete user documentation site for `commflow`. Start with [commflow Start Here](./user-manual.md), then read [Request Usage](./request.md), [SSE Usage](./sse.md), [RPC Usage](./rpc.md), [Socket Usage](./socket.md), [Configuration](./configuration.md), and [Errors And Retries](./errors-and-retries.md).

Together these pages form the complete user documentation site. Runtime features that are not released yet are clearly marked as documentation-first target behavior so they are not confused with `0.0.1` runtime availability.

## Current Implementation State

`commflow@0.0.1` is a published skeleton package. It exposes a stable project manifest API that describes the planned transport families, but it does not yet ship request, SSE, RPC, or socket runtime clients.

The current package exports:

- `COMMFLOW_CHANNELS`
- `createCommflowManifest()`
- TypeScript types for the transport manifest

Everything else, including the request runtime API, is still planned work and is documented only in preview pages.

There is no runtime configuration surface in `0.0.1`. You do not need environment variables, proxy settings, retry policies, or VextJS integration options to use the current manifest API.

## Where To Go Next

- Start with [commflow Start Here](./user-manual.md) for the complete feature scope and reading path.
- Read [Feature Overview](./runtime-guides.md) to choose request, SSE, RPC, or socket.
- Read [Request Usage](./request.md), [SSE Usage](./sse.md), [RPC Usage](./rpc.md), and [Socket Usage](./socket.md) for each feature.
- Read [Configuration](./configuration.md) for timeout, retry, targets, and hooks.
- Read [Errors And Retries](./errors-and-retries.md) for failure recovery boundaries.
- Read [VextJS Integration](./vext-integration.md) for the first target consumer.
- Use [Current Package Quick Check](./quick-start.md) for the currently executable API.
- Read [Manifest API](./manifest-api.md) for every released export and field.
- Read [Transport Map](./transports.md) to understand the four communication families.
- Read [Request Preview](./request-preview.md) for the first planned runtime path.
- Use [Troubleshooting](./troubleshooting.md) if an import, Node version, or preview API expectation fails.
