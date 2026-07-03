# 功能总览

> 本页是 `commflow` 用户手册的功能地图。它帮助用户按通信场景选择 request、SSE、RPC 或 socket，并进入对应的完整使用章节。当前 `commflow@0.0.1` 尚未发布 runtime client。

## 目录导航

- [功能矩阵](#功能矩阵)
- [按场景选择](#按场景选择)
- [共享能力](#共享能力)
- [章节入口](#章节入口)
- [当前版本边界](#当前版本边界)

## 功能矩阵

| 功能 | 通信模型 | 用户入口 | 主要能力 |
| --- | --- | --- | --- |
| request | 一次性请求/响应 | [Request 使用](./request.md) | HTTP 调用、timeout、retry、target、headers、context、hook。 |
| SSE | 服务端单向事件流 | [SSE 使用](./sse.md) | 订阅、消息处理、重连、关闭、资源释放。 |
| RPC | 过程调用 | [RPC 使用](./rpc.md) | procedure 调用、参数、返回值、target、typed contract 扩展。 |
| socket | 长连接双向消息 | [Socket 使用](./socket.md) | connect、send、on、heartbeat、reconnect、close。 |
| VextJS adapter | 框架接入 | [VextJS 集成方向](./vext-integration.md) | 承接 `app.fetch` 替换，保持 core 框架无关。 |

## 按场景选择

| 用户场景 | 推荐功能 | 原因 |
| --- | --- | --- |
| 请求 REST API 或内部 HTTP 服务 | request | 保留 HTTP 语义，适合一次性调用。 |
| 订阅任务进度、通知、状态更新 | SSE | 单向事件流简单稳定。 |
| 服务间按过程名调用 | RPC | 业务代码可以关注 procedure，而不是 URL/method。 |
| 聊天、房间、实时协作 | socket | 需要双向长连接和事件监听。 |
| 替换 VextJS fetch 编排 | request + VextJS adapter | request 是最先落地的共享通信核心。 |

## 共享能力

这些能力应跨 request、SSE、RPC、socket 尽量保持一致：

| 能力 | 用户价值 | 详情 |
| --- | --- | --- |
| timeout | 控制调用或连接等待时间 | [配置指南](./configuration.md) |
| retry / reconnect | 处理短暂失败和网络抖动 | [错误与重试](./errors-and-retries.md) |
| target | 多后端服务命名入口 | [配置指南](./configuration.md) |
| context | 透传 requestId、tenant、trace metadata | [配置指南](./configuration.md) |
| hooks | 日志、trace、headers 注入和诊断 | [配置指南](./configuration.md) |
| structured error | 区分 HTTP、timeout、network、abort、hook failure | [错误与重试](./errors-and-retries.md) |

## 章节入口

1. 开始使用：[commflow 开始使用](./user-manual.md)
2. HTTP 调用：[Request 使用](./request.md)
3. 服务端事件：[SSE 使用](./sse.md)
4. 过程调用：[RPC 使用](./rpc.md)
5. 长连接消息：[Socket 使用](./socket.md)
6. 配置：[配置指南](./configuration.md)
7. 错误恢复：[错误与重试](./errors-and-retries.md)
8. VextJS：[VextJS 集成方向](./vext-integration.md)

## 当前版本边界

`commflow@0.0.1` 当前只能执行 manifest API。完整功能页是用户使用文档先行目标，不是已发布 runtime 声明。当前包验证见 [当前包快速验证](./quick-start.md)，已发布字段见 [Manifest API](./manifest-api.md)。
