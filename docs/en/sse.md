# SSE Usage

> This page is the user-facing usage chapter for SSE. It describes how users should subscribe to server event streams, handle messages, reconnect, handle errors, and close streams after runtime implementation. `commflow@0.0.1` does not ship SSE runtime yet.

## Contents

- [When To Use It](#when-to-use-it)
- [Create An SSE Client](#create-an-sse-client)
- [Subscribe To Events](#subscribe-to-events)
- [Handle Event Types](#handle-event-types)
- [Reconnect Policy](#reconnect-policy)
- [Close And Cleanup](#close-and-cleanup)
- [Error Handling](#error-handling)
- [When Not To Use SSE](#when-not-to-use-sse)

## When To Use It

SSE fits server-to-client event delivery:

| Scenario | Fit |
| --- | --- |
| Notifications, state updates, job progress | Yes |
| Server-to-client one-way event streams | Yes |
| HTTP streaming works better through browsers or gateways | Yes |
| Client also needs to send continuous messages | Use [Socket](./socket.md) |
| One-shot request/response | Use [Request](./request.md) |

## Create An SSE Client

```ts
import { createCommflowSseClient } from 'commflow';

const sse = createCommflowSseClient({
  baseURL: 'https://events.example.com',
  retry: {
    attempts: 5,
    delay: 1000
  }
});
```

| Option | User meaning |
| --- | --- |
| `baseURL` | Event service URL. |
| `retry.attempts` | Maximum reconnect attempts after disconnect. |
| `retry.delay` | Base reconnect delay. |

## Subscribe To Events

```ts
const stream = sse.subscribe('/notifications', {
  onMessage(event) {
    console.log(event.type, event.data);
  },
  onError(error) {
    console.error('sse failed', error);
  }
});
```

The returned `stream` must expose a close operation so users can release the connection on unmount, service shutdown, or task completion.

## Handle Event Types

```ts
const stream = sse.subscribe('/jobs/42/events', {
  onMessage(event) {
    if (event.type === 'job.progress') {
      updateProgress(event.data.percent);
    }

    if (event.type === 'job.done') {
      markDone(event.data.result);
    }
  }
});
```

Prefer structured event types instead of treating every event as an untyped string.

## Reconnect Policy

An SSE disconnect is not always business failure; it may be a short network interruption.

| Scenario | Guidance |
| --- | --- |
| Short network break | Reconnect automatically. |
| Auth expiry | Surface to business code, refresh token, then resubscribe. |
| Non-recoverable server error | Stop reconnecting and notify the user. |
| Page or task ended | Close manually and do not reconnect. |

## Close And Cleanup

```ts
await stream.close();
```

Always release the stream when:

- a frontend component unmounts;
- a server request lifecycle ends;
- user switches tenant, project, or topic;
- a task completes and progress events are no longer needed.

## Error Handling

SSE errors should be distinguishable:

| Error | Handling |
| --- | --- |
| Network disconnect | Reconnect by retry policy. |
| Server rejection | Surface to business code. |
| Message parse failure | Record raw message and topic for diagnostics. |
| Retry exhausted | Enter final failed state. |

See [Errors And Retries](./errors-and-retries.md) for the broader error model.

## When Not To Use SSE

If users need continuous client-to-server messages, rooms, binary data, or strongly interactive realtime channels, use [Socket Usage](./socket.md) instead of emulating a duplex protocol with SSE.
