# Configuration

> **Planned APIs:** This page documents client, target, per-call, and adapter configuration after runtime release. `commflow@0.0.2` has no runtime configuration surface; see [Current Release Quick Start](./quick-start.md) for runnable exports.

## How To Use This Page

Choose default timeout, retry/reconnect, and service addressing before creating a client, then use per-call options only for exceptions. Keep context, metadata, and hooks centralized so business code does not rebuild them for every call.

## Configuration Layers

| Layer | Purpose | Examples |
| --- | --- | --- |
| client defaults | Default behavior for all calls or connections under one client | `baseURL`, `timeout`, `retry`, `reconnect` |
| target configuration | Named entries for multiple backend services | `targets: [{ name, baseURL }]` |
| per-call options | Overrides one call only | `request.get('/path', { timeout: 1000 })` |
| adapter configuration | Framework integration settings outside the core package | VextJS `propagateRequestId` |

Recommendation: put stable values at the client or target layer, and put temporary differences in per-call options.

## Core Options

| Option | Applies to | Target meaning | Selection guidance |
| --- | --- | --- | --- |
| `baseURL` | request / SSE | Default service URL | Use when one client talks to one service. |
| `headers` | request / RPC | Default request headers | Store shared headers, not fields that change every call. |
| `timeout` | request / RPC | Maximum wait for one call | Start around 3000-10000ms, then tune by service SLA. |
| `retry` | request / RPC | Extra attempts after retryable failure | v1 uses a number; enable for idempotent calls and be careful with non-idempotent writes. |
| `retryDelay` | request / RPC | Delay before retry | Use milliseconds or `(attempt) => ms`. |
| `reconnect` | SSE / socket | Reconnect policy after connection loss | Not the same as request retry; it must handle close and resubscribe. |
| `targets` | request / RPC | Named backend services | Use when one client reaches multiple internal services. |
| `resolver` | RPC | Resolve procedure/service to endpoint | Centralizes service discovery, static addresses, or load balancing. |
| `contextProvider` | request / adapter | Inject requestId, tenant, or trace metadata | Use host framework context instead of rebuilding metadata in business code. |
| `metadata` | RPC / SSE / socket | Propagate call or connection context | Use for requestId, trace, and tenant, not business body data. |
| `hooks` | request / RPC | Observe or lightly adjust lifecycle | Good for logs, traces, and header injection, not business branching. |
| `heartbeatInterval` | socket | Long-lived connection heartbeat interval | Match the server heartbeat requirements. |

## Target Configuration

Use targets for multiple backend services instead of hardcoding several base URLs in application code.

```ts
const request = createCommflowRequestClient({
  targets: [
    {
      name: 'user',
      baseURL: 'https://user.internal',
      timeout: 3000
    },
    {
      name: 'billing',
      baseURL: 'https://billing.internal',
      timeout: 8000,
      retry: 2
    }
  ]
});

await request.target('user').get('/profiles/42');
await request.target('billing').get('/invoices/latest');
```

Override order:

| Source | Priority |
| --- | --- |
| per-call options | Highest, affects one call only |
| target configuration | Middle, affects that target |
| client defaults | Lowest, fallback behavior |

## Hook Configuration

Hooks should observe the communication lifecycle, not hide business logic in the transport layer.

```ts
const request = createCommflowRequestClient({
  hooks: {
    beforeRequest(event) {
      event.headers.set('x-request-source', 'commflow');
    },
    afterResponse(event) {
      console.log(event.request.method, event.response.status, event.durationMs);
    },
    onRetry(event) {
      console.warn('retrying request', event.attempt, event.reason);
    },
    onError(event) {
      console.error('request failed', event.error);
    }
  }
});
```

Hook boundaries:

| Hook | Can mutate request | Failure impact |
| --- | --- | --- |
| `beforeRequest` | Can mutate headers | Throwing blocks dispatch. |
| `afterResponse` | Does not mutate response | Records secondary hook failure; does not turn success into failure. |
| `onRetry` | Does not change retry decision | Records secondary hook failure; does not cancel the retry. |
| `onError` | Does not replace original error | Records secondary hook failure. |

## VextJS Boundary

VextJS is the first target consumer, but the core package should not be tied to VextJS. Framework-specific options belong in the adapter layer.

| Option | Layer | Notes |
| --- | --- | --- |
| `timeout` / `retry` / `retryDelay` | commflow core | Shared by request / RPC where possible. |
| `requestIdHeader` | commflow core or adapter shared | The adapter may provide a default. |
| `propagateRequestId` | VextJS adapter | Controls whether the Vext request context propagates requestId. |
| `proxy` / `fetch hook` compatibility | VextJS adapter | Keeps behavior stable while replacing `app.fetch`. |

## Current Release Note

`commflow@0.0.2` has no runtime configuration surface. You do not need environment variables, proxy settings, retry policies, or VextJS integration options to use the current package.

If you only want to verify the released package, read [Current Release Quick Start](./quick-start.md). To understand how configuration affects recovery, continue to [Errors And Retries](./errors-and-retries.md).
