# FAQ 与排错

本页覆盖 `commflow@0.0.2` 新用户最容易遇到的问题。

## Node.js 版本

`commflow` 包运行时要求是 Node.js `>=20.0.0`。

如果 Node 版本更低，请先升级 Node：

```bash
node --version
```

## 无法导入 `commflow`

先确认你在运行示例的项目里安装了包：

```bash
npm install commflow
```

如果使用 ESM 文件，请把文件命名为 `quick-start.mjs`，或者在应用的 `package.json` 中设置 `"type": "module"`。

如果使用 CommonJS，建议使用 dynamic import：

```js
const { createCommflowManifest } = await import('commflow');
```

## 为什么没有 request client 导出

这是 `commflow@0.0.2` 的预期状态。

当前已发布 API 只包含 manifest metadata：

- `COMMFLOW_CHANNELS`
- `createCommflowManifest()`
- manifest 相关 TypeScript 类型

request timeout、retry、proxy、hooks、SSE、RPC 和 socket runtime client 都还处于计划阶段，尚未发布。

## 配置

`commflow@0.0.2` 还没有运行时配置面，因为 runtime clients 尚未发布。

使用当前 manifest API 不需要环境变量、配置文件、proxy 设置、retry policy 或 VextJS integration options。

## 在哪里阅读完整文档

按你的目标选择入口：

- [当前版本快速开始](./quick-start.md)
- [产品功能手册（规划 API）](./user-manual.md)
- [功能总览](./runtime-guides.md)
- [Manifest API](./manifest-api.md)
- [能力状态](./transports.md)
