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
      text: 开始使用
      link: /zh/user-manual
    - theme: alt
      text: 功能总览
      link: /zh/runtime-guides
    - theme: alt
      text: 文档地图
      link: /zh/doc-index

features:
  - title: 文档先行
    details: 用户文档站先冻结所有功能的使用方式，后续实现、测试与 VextJS 替换都围绕文档验收。
  - title: 四类通信能力
    details: 最终目标覆盖 request、SSE、RPC 与 socket，而不是只停留在当前 manifest。
  - title: VextJS-first
    details: VextJS 是首个重点消费者，但 commflow core 不绑定任何框架。
  - title: 功能章节完整
    details: Request、SSE、RPC、Socket、配置、错误、排错和 VextJS 接入都有对应用户使用章节。
  - title: Node.js Library
    details: npm 包名为 `commflow`，当前运行时基线是 Node.js 20 或更高版本。
  - title: Apache-2.0
    details: 项目使用 Apache-2.0 协议发布。
---

## 目录导航

- [完整用户文档站](#完整用户文档站)
- [当前实现状态](#当前实现状态)
- [下一步阅读](#下一步阅读)

## 完整用户文档站

`commflow` 的站点文档是完整用户使用文档站。请先阅读 [commflow 开始使用](./user-manual.md)，再按功能进入 [Request 使用](./request.md)、[SSE 使用](./sse.md)、[RPC 使用](./rpc.md)、[Socket 使用](./socket.md)、[配置指南](./configuration.md) 和 [错误与重试](./errors-and-retries.md)。

这些页面共同组成完整用户文档站。当前未发布的 runtime 能力会明确标注为文档先行目标，避免误读为 `0.0.1` 已经发布。

## 当前实现状态

`commflow@0.0.1` 是已发布的骨架包。它已经提供项目 manifest API，用来描述计划中的通信能力边界；但它还没有发布 request、SSE、RPC 或 socket runtime client。

当前 npm 包导出：

- `COMMFLOW_CHANNELS`
- `createCommflowManifest()`
- transport manifest 相关 TypeScript 类型

除此之外，包括 request runtime API 在内的能力仍处于计划阶段，只能写在 preview 文档中。

`0.0.1` 还没有运行时配置面。使用当前 manifest API 不需要环境变量、proxy 设置、retry policy 或 VextJS integration options。

## 下一步阅读

- 先读 [commflow 开始使用](./user-manual.md)，理解完整功能范围和阅读路径。
- 阅读 [功能总览](./runtime-guides.md) 选择 request、SSE、RPC 或 socket。
- 阅读 [Request 使用](./request.md)、[SSE 使用](./sse.md)、[RPC 使用](./rpc.md)、[Socket 使用](./socket.md) 学习各功能用法。
- 阅读 [配置指南](./configuration.md) 理解 timeout、retry、target 和 hook。
- 阅读 [错误与重试](./errors-and-retries.md) 理解失败恢复边界。
- 阅读 [VextJS 集成方向](./vext-integration.md) 了解首个目标消费者。
- 从 [当前包快速验证](./quick-start.md) 运行当前真实可用 API。
- 阅读 [Manifest API](./manifest-api.md) 了解每个已发布导出和字段。
- 阅读 [通信能力地图](./transports.md) 理解四类通信方向。
- 阅读 [Request 预览](./request-preview.md) 了解首个计划落地的 runtime。
- 如果导入、Node 版本或 preview API 预期不一致，阅读 [FAQ 与排错](./troubleshooting.md)。
