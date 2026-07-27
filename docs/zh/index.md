---
pageType: home

hero:
  name: commflow
  text: 面向 Node.js 的通信编排层
  tagline: 用一套框架无关抽象承接 request、SSE、RPC 与 socket 通信，并以 VextJS 作为首个重点接入对象。
  image:
    src: /favicon.svg
    alt: commflow logo
  actions:
    - theme: brand
      text: 阅读用户手册
      link: /zh/user-manual
    - theme: alt
      text: 当前版本快速开始
      link: /zh/quick-start
    - theme: alt
      text: 选择通信方式
      link: /zh/runtime-guides

features:
  - title: 一套通信模型
    details: request、SSE、RPC 与 socket 共享 target、context、错误和可靠性心智。
  - title: 四类通信能力
    details: 最终目标覆盖 request、SSE、RPC 与 socket，而不是只停留在当前 manifest。
  - title: VextJS-first
    details: VextJS 是首个重点消费者，但 commflow core 不绑定任何框架。
  - title: 按任务阅读
    details: 每种通信方式、配置、可靠性、排错和 VextJS 接入都有独立用户章节。
  - title: Node.js Library
    details: npm 包名为 `commflow`，当前运行时基线是 Node.js 20 或更高版本。
  - title: Apache-2.0
    details: 项目使用 Apache-2.0 协议发布。
---

## 选择你的入口

| 你的目标 | 从这里开始 |
| --- | --- |
| 使用 npm 当前发布版本 | [当前版本快速开始](./quick-start.md) |
| 了解 commflow 的完整功能与用法 | [commflow 用户手册](./user-manual.md) |
| 在四种通信方式中做选择 | [功能总览](./runtime-guides.md) |
| 排查导入、版本或调用问题 | [FAQ 与排错](./troubleshooting.md) |

## 完整用户手册

`commflow` 用一套框架无关的通信层覆盖普通请求、服务端事件、过程调用和双向长连接。请先阅读 [commflow 用户手册](./user-manual.md)，再按任务进入 [Request](./request.md)、[SSE](./sse.md)、[RPC](./rpc.md)、[Socket](./socket.md)、[配置指南](./configuration.md) 和 [错误与重试](./errors-and-retries.md)。

这些页面共同组成完整用户手册；每页只解决一种用户任务，不要求你理解项目实现或文档建设过程。

## 当前实现状态

`commflow@0.0.1` 是已发布的骨架包。它已经提供项目 manifest API，用来描述计划中的通信能力边界；但它还没有发布 request、SSE、RPC 或 socket runtime client。

当前 npm 包导出：

- `COMMFLOW_CHANNELS`
- `createCommflowManifest()`
- transport manifest 相关 TypeScript 类型

`0.0.1` 还没有运行时配置面。使用当前 manifest API 不需要环境变量、proxy、retry 或 VextJS 接入配置。完整状态和可运行示例见 [当前版本快速开始](./quick-start.md)。

## 下一步阅读

- 先读 [commflow 用户手册](./user-manual.md)，理解完整功能范围和阅读路径。
- 阅读 [功能总览](./runtime-guides.md) 选择 request、SSE、RPC 或 socket。
- 阅读 [Request](./request.md)、[SSE](./sse.md)、[RPC](./rpc.md)、[Socket](./socket.md) 学习各功能用法。
- 阅读 [配置指南](./configuration.md) 理解 timeout、retry、target 和 hook。
- 阅读 [错误与重试](./errors-and-retries.md) 理解失败恢复边界。
- 阅读 [接入 VextJS](./vext-integration.md) 了解兼容目标与接入前置条件。
- 从 [当前版本快速开始](./quick-start.md) 运行当前真实可用 API。
- 阅读 [Manifest API](./manifest-api.md) 了解每个已发布导出和字段。
- 阅读 [通信能力地图](./transports.md) 理解四类通信方向。
- 仅在评估尚未稳定的 API 草案时阅读 [Request 设计草案](./request-preview.md)。
- 如果导入、Node 版本或 preview API 预期不一致，阅读 [FAQ 与排错](./troubleshooting.md)。
