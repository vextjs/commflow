# Request Usage

> This page is the user-facing usage chapter for request. It describes how users should create a request client, send calls, configure targets, override one call, provide context, use hooks, and handle errors after runtime implementation. `commflow@0.0.1` does not ship request runtime yet.

## Contents

- [When To Use It](#when-to-use-it)
- [Create A Client](#create-a-client)
- [Send A GET Request](#send-a-get-request)
- [Send A POST Request](#send-a-post-request)
- [Use Targets For Multiple Services](#use-targets-for-multiple-services)
- [Override One Call](#override-one-call)
- [Provide Request Context](#provide-request-context)
- [Use Lifecycle Hooks](#use-lifecycle-hooks)
- [Error Handling](#error-handling)
- [VextJS Relationship](#vextjs-relationship)

## When To Use It

request fits one-shot request/response communication:

| Scenario | Fit |
| --- | --- |
| Call REST APIs | Yes |
| Call internal HTTP services | Yes |
| Centralize timeout / retry / headers | Yes |
| Continuous event stream | Use [SSE](./sse.md) |
| Bidirectional realtime messaging | Use [Socket](./socket.md) |
| Procedure-style service calls | Consider [RPC](./rpc.md) |

## Create A Client

```ts
import { createCommflowRequestClient } from 'commflow';

const request = createCommflowRequestClient({
  baseURL: 'https://api.example.com',
  timeout: 5000,
  retry: 2,
  headers: {
    accept: 'application/json'
  }
});
```

| Option | User meaning |
| --- | --- |
| `baseURL` | Default service URL for relative paths. |
| `timeout` | Maximum wait for one request. |
| `retry` | Retry count or policy for retryable failures. |
| `headers` | Default request headers. |

## Send A GET Request

```ts
const response = await request.get('/users/42');

if (!response.ok) {
  return null;
}

const user = await response.json();
```

request keeps `fetch()`-style semantics by default: HTTP 4xx/5xx is a response, not a transport error. Users should inspect `response.ok`, status codes, or project helpers for business failure.

## Send A POST Request

```ts
const response = await request.post('/orders', {
  productId: 'p-100',
  quantity: 2
});

const order = await response.json();
```

POST, PUT, PATCH, and DELETE should not be retried aggressively by default. Enable stronger retry only when the business protocol provides an idempotency key.

## Use Targets For Multiple Services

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

const profile = await request.target('user').get('/profiles/42');
const invoice = await request.target('billing').get('/invoices/latest');
```

Targets let users organize calls by service name instead of scattering service URLs through application code.

## Override One Call

```ts
await request.post('/orders', order, {
  timeout: 10000,
  retry: 0,
  headers: {
    'x-feature': 'checkout'
  }
});
```

Override order:

| Source | Priority |
| --- | --- |
| Per-call options | Highest |
| Target options | Middle |
| Client defaults | Lowest |

## Provide Request Context

```ts
const request = createCommflowRequestClient({
  contextProvider() {
    return {
      requestId: 'req-123',
      propagatedHeaders: {
        'x-tenant-id': 'tenant-a'
      },
      metadata: {
        source: 'checkout'
      }
    };
  }
});
```

Context is for cross-call data such as requestId, tenant, and trace metadata. Business input should remain explicit in body, query, or headers.

## Use Lifecycle Hooks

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

Hooks are for logs, traces, header injection, and diagnostics. They should not hide core business branching. See [Configuration](./configuration.md) for hook boundaries.

## Error Handling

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

See [Errors And Retries](./errors-and-retries.md) for the error model.

## VextJS Relationship

The VextJS replacement path starts with request: timeout, retry, proxy, request context, and hook behavior currently owned by `app.fetch` should migrate into `commflow` request core. See [VextJS Integration](./vext-integration.md).
