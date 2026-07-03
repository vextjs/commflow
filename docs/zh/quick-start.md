# commflow 快速上手

如果你第一次使用 `commflow`，请从本页开始。本页只展示 `commflow@0.0.1` 已经存在并可运行的 API。

## 目录导航

- [安装](#安装)
- [运行时要求](#运行时要求)
- [读取 manifest](#读取-manifest)
- [运行示例](#运行示例)
- [预期输出](#预期输出)
- [输出含义](#输出含义)
- [当前还不包含什么](#当前还不包含什么)
- [下一步](#下一步)

## 安装

```bash
npm install commflow
```

## 运行时要求

`commflow` npm 包运行时要求是 Node.js `>=20.0.0`。

文档站使用 Rspress 构建，它有单独的构建期 Node.js 要求；这个要求不会改变只安装 `commflow` 的应用运行时要求。

## 读取 manifest

创建 `quick-start.mjs`：

```ts
import {
  COMMFLOW_CHANNELS,
  createCommflowManifest
} from 'commflow';

const manifest = createCommflowManifest();

console.log(JSON.stringify({
  channels: COMMFLOW_CHANNELS,
  primaryIntegration: manifest.primaryIntegration,
  plannedReplacement: manifest.plannedReplacement,
  descriptors: manifest.descriptors.map((item) => ({
    name: item.name,
    streaming: item.streaming,
    bidirectional: item.bidirectional
  }))
}, null, 2));
```

## 运行示例

```bash
node quick-start.mjs
```

## 预期输出

```json
{
  "channels": [
    "request",
    "sse",
    "rpc",
    "socket"
  ],
  "primaryIntegration": "vextjs",
  "plannedReplacement": "vext/app.fetch",
  "descriptors": [
    {
      "name": "request",
      "streaming": false,
      "bidirectional": false
    },
    {
      "name": "sse",
      "streaming": true,
      "bidirectional": false
    },
    {
      "name": "rpc",
      "streaming": true,
      "bidirectional": true
    },
    {
      "name": "socket",
      "streaming": true,
      "bidirectional": true
    }
  ]
}
```

如果你看到这段输出，说明包已正确安装，已发布的 manifest API 可以正常运行。

## 输出含义

manifest 描述的是项目方向，不是已经发布的 runtime client：

- `request`：计划中的首个 runtime，用于一次性请求/响应编排。
- `sse`：计划中的服务端单向流推送。
- `rpc`：计划中的 typed contract / procedure-style 通信。
- `socket`：计划中的长连接双向消息通道。

`primaryIntegration` 当前是 `vextjs`，表示 VextJS 是第一个重点集成目标。`plannedReplacement` 是 `vext/app.fetch`，表示真实 request runtime 存在后计划替换的 VextJS request 路径。

## 当前还不包含什么

`commflow@0.0.1` 还没有发布 request runtime client。不要把 preview 文档里的 planned API 名称当作生产 import 使用。

## 下一步

- 阅读 [Manifest API](./manifest-api.md) 了解每个字段和导出项。
- 阅读 [通信能力地图](./transports.md) 理解长期 channel 模型。
- 阅读 [Request 预览](./request-preview.md) 了解计划中的 request 能力。
- 如果导入或版本检查失败，阅读 [FAQ 与排错](./troubleshooting.md)。
- 阅读 [VextJS 集成方向](./vext-integration.md) 了解首个目标消费者。
