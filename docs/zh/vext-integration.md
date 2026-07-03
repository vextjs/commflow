# VextJS 集成方向

VextJS 是 `commflow` 的首个重点消费者，但 `commflow` core 会保持框架无关。

## 目录导航

- [为什么先接 VextJS](#为什么先接-vextjs)
- [近期目标](#近期目标)
- [当前状态](#当前状态)
- [后续会补什么](#后续会补什么)

## 为什么先接 VextJS

VextJS 当前已有 request 编排路径，承担 timeout、retry、proxy 与 request context 等职责。因此它很适合作为共享通信层的第一个消费者。

## 近期目标

近期方向是用 `commflow` request core 加上 VextJS-side integration layer，逐步替换 VextJS 现有 request 编排职责。

## 当前状态

`commflow@0.0.1` 还没有替换任何 VextJS runtime 路径。本页只是集成方向，不是迁移指南。

## 后续会补什么

正式 VextJS 迁移指南需要等待：

- 已发布的 `commflow` request runtime
- VextJS adapter 或 integration wrapper
- compatibility tests
- before/after 示例
- 标明支持版本范围的 release notes
