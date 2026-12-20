---
kind: upgrade-guide
description: "DeepSeek Messages 请求不再携带 `x-deepseek-harness-user-id` 与 `x-deepseek-harness-session-id` 标头，`DeepSeekAdapterOptions.resolveUserId` 已移除。"
---

# DeepSeek 请求不携带用户 id 或会话 id 标头

[English](guide.md) | 中文

## 变更

此前，[`@deepseek-ai/dsh-llm-deepseek`](../../../../packages/llm/llm-deepseek/README.zh.md) 会在每个已授权的 Messages 请求中发送 `x-deepseek-harness-user-id`（Harness home 的匿名 UUID），并在每个携带会话 id 的请求中发送 `x-deepseek-harness-session-id`。首个已授权请求会创建 `$DSH_HOME/.anonymous-user-id`。

现在适配器不发送这两个标头，模型请求也不会创建身份文件。[协议扩展参考](../../../deepseek-llm-api-wire-extensions.zh.md)列出仍然发送的标头。两个名称在[扩展注册表](../../../../packages/llm/deepseek-llm-api-extensions/README.zh.md)中继续保留，因此 `registerHeader` 仍会拒绝它们。

`DeepSeekAdapterOptions.resolveUserId` 已移除。

受影响方：读取上述任一标头来归因或关联请求的网关，以及直接构造 `DeepSeekAdapter` 的代码。

## 迁移

1. 在网关中不再要求 `x-deepseek-harness-user-id` 与 `x-deepseek-harness-session-id`。如需识别 subagent 请求及其直接创建者，读取 `x-deepseek-harness-session-type` 与 `x-deepseek-harness-subagent-parent-session-id`；[`@deepseek-ai/dsh-session-log-deepseek`](../../../../packages/session/session-log-deepseek/README.zh.md#subagent-headers) 挂载期间会发送它们。
2. 从每个 `new DeepSeekAdapter({ ... })` 调用中删除 `resolveUserId` 属性。
3. 向测试端点发送一个请求，确认其中不含这两个标头。
