# Socket

> Complete contract: establish bidirectional long-lived connections and handle messages, events, heartbeat, reconnect, authentication, errors, and closing. See [Current Version Quick Start](./quick-start.md) for runnable exports in the current release.

## When To Use It

socket fits long-lived bidirectional realtime communication:

| Scenario | Fit |
| --- | --- |
| Chat, collaboration, room messages | Yes |
| Realtime state sync | Yes |
| Both client and server actively send messages | Yes |
| Server-to-client one-way events | Consider [SSE](./sse.md) |
| One-shot request/response | Use [Request](./request.md) |

## Create A Socket Client

```ts
import { createCommflowSocketClient } from 'commflow';

const socket = createCommflowSocketClient({
  url: 'wss://socket.example.com',
  heartbeatInterval: 30000,
  reconnect: {
    attempts: 5,
    delay: 1000
  }
});
```

| Option | User meaning |
| --- | --- |
| `url` | WebSocket service URL. |
| `heartbeatInterval` | Heartbeat interval. |
| `reconnect` | Reconnect policy after disconnect. |

## Connect And Close

```ts
await socket.connect();

// ...use the connection

await socket.close();
```

The lifecycle must be explicit. Users should know when the connection starts, when it closes, and whether reconnect is still active after close.

## Send Messages

```ts
await socket.send({
  type: 'chat.message',
  payload: {
    roomId: 'room-a',
    text: 'hello'
  }
});
```

Recommended message shape:

| Field | Meaning |
| --- | --- |
| `type` | Message type. |
| `payload` | Business data. |
| `requestId` | Optional correlation or diagnostics id. |

Ordering and backpressure:

| Scenario | Target behavior |
| --- | --- |
| Send before open | Queue the message by default, or fail immediately by user config. |
| Send during reconnect | Preserve order and flush after reconnect. |
| Server or browser buffer is too high | Expose `drain` or backpressure state to avoid unbounded memory growth. |
| User manually closes | Clear the queue and do not resend. |

## Listen To Events

```ts
const unsubscribe = socket.on('message', (message) => {
  console.log(message.type, message.payload);
});

unsubscribe();
```

Listeners must be releasable to avoid leaks after page switches, service shutdown, or repeated subscriptions.

## Heartbeat And Reconnect

| Scenario | Guidance |
| --- | --- |
| Heartbeat timeout | Treat connection as unavailable and reconnect or fail. |
| Short network break | Reconnect by policy. |
| Server closed connection | Check close reason before reconnecting. |
| User closed connection | Do not reconnect automatically. |

Resubscribe:

```ts
const socket = createCommflowSocketClient({
  url: 'wss://socket.example.com',
  reconnect: { attempts: 5, delay: 1000 },
  resubscribeOnReconnect: true
});

await socket.subscribe('room-a');
```

Whether reconnect automatically resubscribes must be configurable. By default, do not replay business messages that can cause side effects; only restore subscriptions, presence, or read-only state sync when it is safe.

## Auth And Session

Socket connections often require token or session data:

```ts
const socket = createCommflowSocketClient({
  url: 'wss://socket.example.com',
  auth() {
    return {
      token: getAccessToken()
    };
  }
});
```

When auth expires, users should be able to refresh the token and reconnect instead of retrying forever.

## Cleanup

Resources that must be released:

- message listeners;
- reconnect timers;
- heartbeat timers;
- pending request/response correlation;
- socket connection.

## Error Handling

| Error | Handling |
| --- | --- |
| Network disconnect | Reconnect if policy allows. |
| Auth failure | Refresh token or ask user to sign in again. |
| Protocol error | Record message and close reason. |
| Manual close | Do not reconnect. |

See [Errors And Retries](./errors-and-retries.md) for the broader error model.
