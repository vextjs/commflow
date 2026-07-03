# commflow 开始使用

> 这是 `commflow` 用户文档站的开始页。完整使用说明由左侧导航中的功能页共同承载：request、SSE、RPC、socket、VextJS 接入、配置、错误与排错都有各自章节；本页负责帮你快速判断先看哪里。
> 当前 `commflow@0.0.1` 只发布 manifest API，本文档中的 runtime 用法属于文档先行目标，用来约束后续实现和验收。

## 目录导航

- [页面定位](#页面定位)
- [功能总览](#功能总览)
- [安装与运行要求](#安装与运行要求)
- [功能选择](#功能选择)
- [统一使用模型](#统一使用模型)
- [完整功能章节](#完整功能章节)
- [配置与错误处理](#配置与错误处理)
- [VextJS 接入](#vextjs-接入)
- [当前版本边界](#当前版本边界)

## 页面定位

`commflow` 要解决的是服务端通信能力分散的问题。用户最终不应该在不同框架、不同模块里重复维护 timeout、retry、trace、target、hook、错误归一和连接释放策略，而是通过一套统一通信层完成这些任务。

这份文档站的目标是覆盖全部用户功能；本页只是阅读入口，具体用法请进入对应功能章节：

| 功能面 | 用户要完成的事 |
| --- | --- |
| request | 发起普通 HTTP 请求，管理超时、重试、headers、target 和上下文。 |
| SSE | 订阅服务端事件流，处理重连、消息解析、错误和关闭。 |
| RPC | 以过程调用方式访问服务，获得统一 timeout、错误和类型契约扩展空间。 |
| socket | 管理长连接双向消息、心跳、重连、监听释放和关闭。 |
| VextJS 集成 | 用 `commflow` 承接未来 `app.fetch` 替换路径，同时保持 core 框架无关。 |
| 配置 | 理解全局配置、target 配置、单次调用覆盖和 adapter 配置。 |
| 错误与重试 | 区分 HTTP 响应、timeout、network、abort、hook failure 和 retry 策略。 |

## 功能总览

| 章节 | 阅读目的 |
| --- | --- |
| [Request 使用](./request.md) | 学会创建 request client、发起 GET/POST、配置 target、上下文和 hook。 |
| [SSE 使用](./sse.md) | 学会订阅事件流、处理消息、重连、关闭和资源释放。 |
| [RPC 使用](./rpc.md) | 学会调用 procedure、组织 contract、处理调用错误和 target。 |
| [Socket 使用](./socket.md) | 学会连接、发送消息、监听事件、心跳、重连和关闭。 |
| [配置指南](./configuration.md) | 学会选择 timeout、retry、headers、targets、contextProvider、hooks。 |
| [错误与重试](./errors-and-retries.md) | 学会判断哪些错误应该重试，哪些错误应该暴露给业务。 |
| [VextJS 集成方向](./vext-integration.md) | 理解 `commflow` 如何作为 VextJS 的重点接入对象。 |
| [FAQ 与排错](./troubleshooting.md) | 处理当前版本、导入、Node 版本和未发布 API 预期问题。 |

## 安装与运行要求

```bash
npm install commflow
```

运行要求：

| 项目 | 要求 |
| --- | --- |
| Node.js | package runtime 目标为 `>=20.0.0`。 |
| 模块格式 | ESM 优先。 |
| 框架 | core 包保持 framework-agnostic，不依赖 VextJS。 |
| 当前包能力 | `0.0.1` 当前仅可执行 manifest API。 |

## 功能选择

| 你要做什么 | 使用 |
| --- | --- |
| 调 REST API、内部 HTTP 服务、一次性请求 | request |
| 服务端持续向客户端推事件 | SSE |
| 用过程名调用服务、后续希望接 typed contract | RPC |
| 长连接、聊天室、实时双向消息、房间/频道 | socket |
| 替换 VextJS 现有 fetch 编排能力 | VextJS adapter + request core |

## 统一使用模型

四类通信方式应该共享同一组用户心智：

1. 创建 client。
2. 选择 target 或默认服务地址。
3. 设置 timeout、retry、headers、context 和 hook。
4. 发起调用或建立连接。
5. 处理响应、事件、错误和关闭。

```ts
const client = createCommflowRequestClient({
  baseURL: 'https://api.example.com',
  timeout: 5000,
  retry: 2
});
```

同一套配置模型也会被 SSE、RPC、socket 和 VextJS adapter 复用，但不同通信方式会保留自己的生命周期差异。

## 完整功能章节

| 功能 | 用户手册章节 | 核心问题 |
| --- | --- | --- |
| request | [Request 使用](./request.md) | 如何发请求、组织 target、覆盖单次调用、注入上下文和 hook。 |
| SSE | [SSE 使用](./sse.md) | 如何订阅事件、解析消息、重连、关闭和避免订阅泄漏。 |
| RPC | [RPC 使用](./rpc.md) | 如何按 procedure 调服务、传参数、处理返回和错误。 |
| socket | [Socket 使用](./socket.md) | 如何建立连接、收发消息、监听事件、心跳、重连和关闭。 |

## 配置与错误处理

配置不是开发者内部细节，而是用户使用 `commflow` 的核心能力。请阅读：

- [配置指南](./configuration.md)：字段含义、默认层级、target 覆盖、hook 边界、VextJS adapter 边界。
- [错误与重试](./errors-and-retries.md)：HTTP 状态、timeout、network、abort、config、hook failure、retry 策略。

## VextJS 接入

VextJS 是 `commflow` 的首个重点消费者。用户最终关注的是：原有 `app.fetch` 相关 timeout、retry、proxy、request context 和 hook 能否稳定迁移到 `commflow` request core。详细说明见 [VextJS 集成方向](./vext-integration.md)。

## 当前版本边界

当前 `commflow@0.0.1` 仍是骨架包：

| 能力 | 当前状态 | 用户应该看 |
| --- | --- | --- |
| manifest | 已发布 | [Manifest API](./manifest-api.md) |
| request runtime | 未发布 | [Request 使用](./request.md) |
| SSE runtime | 未发布 | [SSE 使用](./sse.md) |
| RPC runtime | 未发布 | [RPC 使用](./rpc.md) |
| socket runtime | 未发布 | [Socket 使用](./socket.md) |
| VextJS adapter | 未发布 | [VextJS 集成方向](./vext-integration.md) |

当前版本的可执行验证见 [当前包快速验证](./quick-start.md)。完整功能文档用于后续实现、测试和发布验收，不应被误读为 `0.0.1` 已发布 runtime。
