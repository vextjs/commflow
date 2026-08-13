# 能力状态

本页对照 `commflow@0.0.2` 当前导出与规划功能手册中的四类通信能力，帮助你判断哪些代码现在可以运行。

## 如何阅读这张地图

本页用于理解产品方向，不是 `commflow@0.0.2` 已发布 runtime API 的列表。

## 当前与完整功能状态

| 能力 | 当前 `0.0.2` 状态 | 规划功能契约 | 现在能不能用 |
| --- | --- | --- | --- |
| `request` | 只有 manifest metadata | 带 timeout、retry、trace、proxy、hooks 的一次性请求/响应编排 | 只能使用 metadata。不要导入 request client。 |
| `sse` | 只有 manifest metadata | 服务端到客户端的事件流 | 只能使用 metadata。runtime 尚未发布。 |
| `rpc` | 只有 manifest metadata | 带 typed contracts 的过程式通信 | 只能使用 metadata。runtime 尚未发布。 |
| `socket` | 只有 manifest metadata | 长连接双向消息通道 | 只能使用 metadata。runtime 尚未发布。 |

如果你需要 metadata 字段级说明，请阅读 [Manifest API](./manifest-api.md)。

## Request

完整 request 契约面向一次性请求/响应流程，覆盖：

- timeout 控制
- retry 策略
- trace metadata 传播
- proxy 选择
- 生命周期 hook

## SSE

`sse` 提供服务端到客户端单向流推送，适合需要有序事件推送但不需要双向 socket 的场景。

## RPC

`rpc` 提供过程式通信，重点是 typed contract 与 transport adapter。

## Socket

`socket` 提供长连接双向消息，适用于事件驱动协作、会话感知消息与实时通信。

## 当前版本边界

`commflow@0.0.2` 只暴露 channel metadata。运行当前代码请从 [当前版本快速开始](./quick-start.md) 进入；规划用法分别见 [Request](./request.md)、[SSE](./sse.md)、[RPC](./rpc.md) 和 [Socket](./socket.md)。
