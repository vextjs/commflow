# SSE 使用

> 本页是 SSE 功能的用户使用章节。它描述开发完成后用户怎样订阅服务端事件流、处理消息、重连、错误和关闭。当前 `commflow@0.0.1` 尚未发布 SSE runtime。

## 目录导航

- [适用场景](#适用场景)
- [创建 SSE client](#创建-sse-client)
- [订阅事件](#订阅事件)
- [处理事件类型](#处理事件类型)
- [重连策略](#重连策略)
- [关闭与资源释放](#关闭与资源释放)
- [错误处理](#错误处理)
- [不适合 SSE 的场景](#不适合-sse-的场景)

## 适用场景

SSE 适合服务端向客户端持续推送事件：

| 场景 | 是否适合 |
| --- | --- |
| 通知、状态更新、任务进度 | 适合 |
| 服务端单向事件流 | 适合 |
| 浏览器或网关更容易接受 HTTP 流 | 适合 |
| 客户端也需要持续发送消息 | 使用 [Socket](./socket.md) |
| 一次性请求/响应 | 使用 [Request](./request.md) |

## 创建 SSE client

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

| 配置 | 用户含义 |
| --- | --- |
| `baseURL` | 事件服务地址。 |
| `retry.attempts` | 断线后最多重连次数。 |
| `retry.delay` | 重连基础延迟。 |

## 订阅事件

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

订阅返回的 `stream` 必须提供关闭能力，用户可以在页面卸载、服务关闭或业务完成时释放连接。

## 处理事件类型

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

推荐按事件类型分支处理，不要把所有消息都塞进一个无结构字符串。

## 重连策略

SSE 断线不一定是业务失败，可能只是网络抖动。建议：

| 场景 | 建议 |
| --- | --- |
| 短暂网络断开 | 自动重连。 |
| 鉴权过期 | 暴露给业务，刷新 token 后重新订阅。 |
| 服务端返回不可恢复错误 | 停止重连并提示用户。 |
| 页面或任务结束 | 主动关闭，不再重连。 |

## 关闭与资源释放

```ts
await stream.close();
```

必须释放的场景：

- 前端组件卸载。
- 服务端 request lifecycle 结束。
- 用户切换 tenant、project 或 topic。
- 任务已完成，不再需要进度事件。

## 错误处理

SSE 错误需要区分：

| 错误 | 处理 |
| --- | --- |
| 网络中断 | 按 retry 策略重连。 |
| 服务端拒绝 | 暴露给业务处理。 |
| 消息解析失败 | 记录原始消息和 topic，避免吞掉诊断信息。 |
| 重连耗尽 | 进入最终失败状态。 |

更多错误模型见 [错误与重试](./errors-and-retries.md)。

## 不适合 SSE 的场景

如果用户需要客户端持续发送消息、房间广播、二进制数据或强交互实时通道，应使用 [Socket 使用](./socket.md)，不要用 SSE 模拟双向协议。
