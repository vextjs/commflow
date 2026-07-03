# VextJS Integration Direction

VextJS is the first intended consumer of `commflow`, but `commflow` core remains framework-agnostic.

## Contents

- [Why VextJS first](#why-vextjs-first)
- [Near-term target](#near-term-target)
- [Current status](#current-status)
- [What to expect later](#what-to-expect-later)

## Why VextJS First

VextJS already has a request orchestration path that handles timeout, retry, proxy, and request context concerns. That makes it a strong first consumer for a shared communication layer.

## Near-term Target

The near-term direction is to replace the responsibilities currently concentrated in VextJS request orchestration with a `commflow` request core plus a VextJS-side integration layer.

## Current Status

`commflow@0.0.1` has not replaced any VextJS runtime path yet. This page is an integration direction, not a migration guide.

## What To Expect Later

A formal VextJS migration guide should wait for:

- a released `commflow` request runtime
- a VextJS adapter or integration wrapper
- compatibility tests
- before/after examples
- release notes that identify the supported version range
