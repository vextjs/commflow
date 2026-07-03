# Manifest API

`commflow@0.0.1` 当前暴露的是 manifest API。manifest 用来描述计划中的通信能力边界，但它还不是 request、SSE、RPC 或 socket 的运行时 client。

## 目录导航

- [导入](#导入)
- [导出项](#导出项)
- [Manifest 字段](#manifest-字段)
- [Channel descriptor 字段](#channel-descriptor-字段)
- [当前 descriptor 值](#当前-descriptor-值)
- [这个 API 不做什么](#这个-api-不做什么)

## 导入

```ts
import {
  COMMFLOW_CHANNELS,
  createCommflowManifest
} from 'commflow';

const manifest = createCommflowManifest();
```

## 导出项

| 导出 | 类型 | 含义 |
| --- | --- | --- |
| `COMMFLOW_CHANNELS` | readonly channel array | 四类计划中的通信方向：`request`、`sse`、`rpc`、`socket`。 |
| `createCommflowManifest()` | function | 返回一个新的 manifest 对象，用来描述当前包的方向。 |
| `default` | function | 与 `createCommflowManifest()` 是同一个函数。 |
| `CommflowChannel` | TypeScript type | `COMMFLOW_CHANNELS` 中 channel 名称的联合类型。 |
| `CommflowChannelDescriptor` | TypeScript interface | 单个 channel descriptor 的字段结构。 |
| `CommflowManifest` | TypeScript interface | 完整 manifest 对象的字段结构。 |

## Manifest 字段

| 字段 | 当前值 | 含义 |
| --- | --- | --- |
| `name` | `commflow` | 包身份。 |
| `focus` | `framework-agnostic` | core 包方向：不把核心能力绑定到某个框架。 |
| `primaryIntegration` | `vextjs` | 第一个重点集成目标。 |
| `plannedReplacement` | `vext/app.fetch` | 真实 request runtime 存在后计划替换的 VextJS request 路径。 |
| `channels` | `['request', 'sse', 'rpc', 'socket']` | manifest 暴露的稳定 channel 名称。 |
| `descriptors` | channel descriptor array | 每类计划通信能力的人读元数据。 |

请把 manifest 当成描述性元数据。它适合用于文档、探针、demo 和早期集成规划。

## Channel descriptor 字段

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `name` | `CommflowChannel` | channel 名称。 |
| `streaming` | `boolean` | 该通信方向是否预计涉及流式或长生命周期消息流。 |
| `bidirectional` | `boolean` | 该通信方向是否计划支持双向消息。 |
| `primaryUse` | `string` | 对计划用途的简短描述。 |

## 当前 descriptor 值

| Channel | `streaming` | `bidirectional` | 主要用途 |
| --- | --- | --- | --- |
| `request` | `false` | `false` | 带 timeout、retry、tracing 和 proxy hooks 的 outbound HTTP request 编排。 |
| `sse` | `true` | `false` | 服务端单向实时事件流，共享生命周期控制。 |
| `rpc` | `true` | `true` | 带 typed contracts 和 transport adapters 的过程式服务间通信。 |
| `socket` | `true` | `true` | 用于事件驱动协作和会话感知消息的长连接双向通道。 |

## 这个 API 不做什么

`commflow@0.0.1` 还没有发布运行时 client。也就是说，当前还没有受支持的导入入口用于：

- 发起 request
- timeout 或 retry 策略
- proxy 选择
- 生命周期 hooks
- SSE、RPC 或 socket adapters

如果你需要计划中的 request runtime，请把 [Request 预览](./request-preview.md) 只当作设计方向阅读。除非 release notes 明确标记为已发布，否则不要把 preview 名称用于生产 import。
