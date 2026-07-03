# Errors And Retries

> This page describes the target error model after runtime implementation. `commflow@0.0.1` does not ship request, SSE, RPC, or socket runtime clients yet, so these error types are not released API.

## Contents

- [Page Role](#page-role)
- [Result Categories](#result-categories)
- [Request Error Handling](#request-error-handling)
- [Retry Policy](#retry-policy)
- [Hook Secondary Failure](#hook-secondary-failure)
- [Troubleshooting Entry Points](#troubleshooting-entry-points)

## Page Role

This page is the errors and recovery chapter of the complete user documentation site. It explains errors, retries, and recovery. Installation, import, Node version, or “why is there no runtime export” questions live in [Troubleshooting](./troubleshooting.md).

## Result Categories

The target error model should make three outcomes easy to distinguish:

| Type | Default behavior | User action |
| --- | --- | --- |
| HTTP 4xx/5xx | request returns `Response` by default | Check `response.ok` or a failure helper. |
| timeout / network / abort | throws a structured error | Use `error.kind` for retry, alerting, or fallback. |
| secondary hook failure | does not replace the main result | Record diagnostics. |

This avoids a common confusion: HTTP 500 is not necessarily a transport error; it is still an HTTP response from the server.

## Request Error Handling

Recommended usage checks HTTP responses first, then catches real transport failures.

```ts
try {
  const response = await request.get('/users/42');

  if (!response.ok) {
    return null;
  }

  return await response.json();
} catch (error) {
  throw error;
}
```

Target error kinds:

| `error.kind` | Meaning | Common action |
| --- | --- | --- |
| `timeout` | One call exceeded `timeout` | Retry, alert, or fallback. |
| `network` | DNS, connection, TLS, or socket failure | Retry and record upstream address. |
| `abort` | User or host cancelled the request | Usually do not retry. |
| `config` | Missing or invalid configuration | Fix configuration; do not auto-retry. |
| `hook` | Blocking hook failed | Fix the hook and keep the original cause chain. |

## Retry Policy

More retry is not always better. Decide based on idempotency, whether the failure is temporary, and whether users can tolerate extra latency.

| Scenario | Guidance |
| --- | --- |
| GET / HEAD | Usually safe for a small retry count. |
| POST resource creation | Be careful unless you have an idempotency key. |
| payment, charging, inventory deduction | Do not auto-retry unless the business protocol supports idempotency. |
| SSE disconnect | Reconnect with a backoff policy. |
| socket disconnect | Reconnect, but handle auth expiry and duplicate subscriptions. |

Minimum target configuration:

```ts
const request = createCommflowRequestClient({
  retry: {
    attempts: 2,
    delay: 200,
    backoff: 'exponential'
  }
});
```

## Hook Secondary Failure

Observer hooks such as `afterResponse`, `onRetry`, and `onError` should not turn an otherwise successful main request into a failure.

| Hook | Target secondary failure behavior |
| --- | --- |
| `afterResponse` | Record the failure, but return the original response. |
| `onRetry` | Record the failure, but do not cancel the selected retry. |
| `onError` | Record the failure, but do not replace the original error. |

Only request-building hooks such as `beforeRequest` should block dispatch when they throw.

## Troubleshooting Entry Points

| Symptom | Read |
| --- | --- |
| The current package has no `createCommflowRequestClient` | [Troubleshooting](./troubleshooting.md) |
| Unsure how to configure timeout or retry | [Configuration](./configuration.md) |
| Unsure whether to use request, SSE, RPC, or socket | [Runtime Guides](./runtime-guides.md) |
| VextJS behavior changes after replacing `app.fetch` | [VextJS Integration](./vext-integration.md) |
