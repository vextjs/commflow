# 通信能力地图

`commflow` 围绕四类通信能力设计。当前包把它们作为 manifest 数据暴露出来，后续版本会逐步把这些方向变成真实 runtime 模块。

## 目录导航

- [如何阅读这张地图](#如何阅读这张地图)
- [当前与计划状态](#当前与计划状态)
- [Request](#request)
- [SSE](#sse)
- [RPC](#rpc)
- [Socket](#socket)
- [当前版本边界](#当前版本边界)

## 如何阅读这张地图

本页用于理解产品方向，不是 `commflow@0.0.1` 已发布 runtime API 的列表。

## 当前与计划状态

| 能力 | 当前 `0.0.1` 状态 | 计划 runtime 方向 | 现在能不能用 |
| --- | --- | --- | --- |
| `request` | 只有 manifest metadata | 带 timeout、retry、trace、proxy、hooks 的一次性请求/响应编排 | 只能使用 metadata。不要导入 request client。 |
| `sse` | 只有 manifest metadata | 服务端到客户端的事件流 | 只能使用 metadata。runtime 尚未发布。 |
| `rpc` | 只有 manifest metadata | 带 typed contracts 的过程式通信 | 只能使用 metadata。runtime 尚未发布。 |
| `socket` | 只有 manifest metadata | 长连接双向消息通道 | 只能使用 metadata。runtime 尚未发布。 |

如果你需要 metadata 字段级说明，请阅读 [Manifest API](./manifest-api.md)。

## Request

`request` 是计划中的首个 runtime 方向，面向一次性请求/响应流程，预计覆盖：

- timeout 控制
- retry 策略
- trace metadata 传播
- proxy 选择
- 生命周期 hook

## SSE

`sse` 是计划中的服务端到客户端单向流推送能力，适合需要有序事件推送但不需要双向 socket 的场景。

## RPC

`rpc` 是计划中的过程式通信能力，重点会落在 typed contract 与 transport adapter。

## Socket

`socket` 是计划中的长连接双向消息能力，适用于事件驱动协作、会话感知消息与实时通信。

## 当前版本边界

`commflow@0.0.1` 只暴露 channel metadata。四类 runtime client 会在后续版本逐步落地。
