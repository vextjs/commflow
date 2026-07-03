# Socket Usage

> This page is the user-facing usage chapter for socket. It describes how users should establish long-lived connections, send messages, listen to events, heartbeat, reconnect, handle errors, and close after runtime implementation. `commflow@0.0.1` does not ship socket runtime yet.

## Contents

- [When To Use It](#when-to-use-it)
- [Create A Socket Client](#create-a-socket-client)
- [Connect And Close](#connect-and-close)
- [Send Messages](#send-messages)
- [Listen To Events](#listen-to-events)
- [Heartbeat And Reconnect](#heartbeat-and-reconnect)
- [Auth And Session](#auth-and-session)
- [Cleanup](#cleanup)
- [Error Handling](#error-handling)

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
