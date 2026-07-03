# Request Preview

> Preview / Unreleased: this page describes the planned request runtime direction. It is not a released API reference.

## Contents

- [Purpose](#purpose)
- [What you can do now](#what-you-can-do-now)
- [What not to import yet](#what-not-to-import-yet)
- [Planned capabilities](#planned-capabilities)
- [Hook semantics](#hook-semantics)
- [What is intentionally not promised](#what-is-intentionally-not-promised)
- [When this becomes a real guide](#when-this-becomes-a-real-guide)

## Purpose

The request runtime is planned as the first real `commflow` runtime module. Its job is to move common request orchestration concerns into a framework-agnostic core while keeping VextJS as the first integration target.

## What You Can Do Now

Today, you can:

- install `commflow`
- read the released [Manifest API](./manifest-api.md)
- inspect the `request` descriptor
- use this page to understand the intended direction before runtime code exists

## What Not To Import Yet

Do not import request runtime names from `commflow@0.0.1`. The package does not yet export a request client, retry policy, timeout helper, proxy selector, hook runner, or VextJS adapter.

If you need to verify the current package, use [Quick Start](./quick-start.md) instead.

## Planned Capabilities

The current design direction includes:

- timeout handling
- retry handling for network errors and response-based failures
- trace and metadata propagation
- proxy selection
- safe observer lifecycle hooks
- normalized request failures

## Hook Semantics

Observer-style hooks are expected to be safe by default: a secondary hook failure should be reported without turning a successful request into a failed request.

## What Is Intentionally Not Promised

This page does not promise:

- a released request client import path
- a finalized options object
- a migration path from VextJS `app.fetch`
- production support for timeout, retry, proxy, or hook behavior

Those details will be documented only after implementation, tests, and release notes exist.

## When This Becomes A Real Guide

This preview can become a formal guide after a release ships a real request runtime and an executable example proves the import path, options, return shape, and failure behavior.
