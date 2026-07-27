# 文档地图

本页按 `commflow` 用户功能组织完整使用文档，帮助用户快速找到各功能的使用说明。

## 开始使用

| 文档 | 何时阅读 |
| --- | --- |
| [commflow 用户手册](./user-manual.md) | 了解完整功能范围、功能选择、统一使用模型和当前版本边界，并决定先读哪个功能页。 |
| [功能总览](./runtime-guides.md) | 按场景选择 request、SSE、RPC、socket 或 VextJS adapter。 |

## 核心通信功能

| 文档 | 何时阅读 |
| --- | --- |
| [Request](./request.md) | 发起 HTTP 请求、设置 timeout/retry、target、context、hook。 |
| [SSE](./sse.md) | 订阅服务端事件、处理消息、重连、关闭和释放资源。 |
| [RPC](./rpc.md) | 按 procedure 调用服务、传参、处理返回和 typed contract。 |
| [Socket](./socket.md) | 建立长连接、发送消息、监听事件、心跳、重连和关闭。 |

## 配置与错误

| 文档 | 何时阅读 |
| --- | --- |
| [配置指南](./configuration.md) | 查询 timeout、retry、headers、target、contextProvider、hooks 等配置。 |
| [错误与重试](./errors-and-retries.md) | 理解 HTTP 状态、timeout、network、aborted、hook failure、retry 和 reconnect 边界。 |
| [FAQ 与排错](./troubleshooting.md) | 处理当前版本、导入、Node 版本和未发布 API 预期问题。 |

## VextJS 接入

| 文档 | 何时阅读 |
| --- | --- |
| [接入 VextJS](./vext-integration.md) | 了解 `app.fetch` 能力对照、接入前置条件和兼容验证路径。 |

## 当前版本与参考

| 文档 | 何时阅读 |
| --- | --- |
| [当前版本快速开始](./quick-start.md) | 验证 `commflow@0.0.1` 当前 manifest API 是否可用。 |
| [Manifest API](./manifest-api.md) | 查询当前已发布导出、字段和 descriptor 值。 |
| [通信能力地图](./transports.md) | 理解 manifest 暴露的四类 channel。 |
| [Request 设计草案](./request-preview.md) | 查看尚未稳定的 request API 草案；完整用户契约以 [Request](./request.md) 为主。 |

## 推荐阅读顺序

1. [commflow 用户手册](./user-manual.md)
2. [功能总览](./runtime-guides.md)
3. [Request](./request.md)
4. [SSE](./sse.md)
5. [RPC](./rpc.md)
6. [Socket](./socket.md)
7. [配置指南](./configuration.md)
8. [错误与重试](./errors-and-retries.md)
9. [接入 VextJS](./vext-integration.md)
10. [FAQ 与排错](./troubleshooting.md)
11. [当前版本快速开始](./quick-start.md)
12. [Manifest API](./manifest-api.md)
