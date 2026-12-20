---
kind: upgrade-guide
description: "DeepSeek Messages requests no longer carry the `x-deepseek-harness-user-id` and `x-deepseek-harness-session-id` headers, and `DeepSeekAdapterOptions.resolveUserId` is removed."
---

# DeepSeek requests carry no user id or Session id header

English | [中文](guide.zh.md)

## Change

Before, [`@deepseek-ai/dsh-llm-deepseek`](../../../../packages/llm/llm-deepseek/README.md) sent `x-deepseek-harness-user-id`, the anonymous UUID of the Harness home, on every authorized Messages request, and `x-deepseek-harness-session-id` on every request that carried a Session id. The first authorized request created `$DSH_HOME/.anonymous-user-id`.

The adapter now sends neither header, and a model request creates no identity file. The [wire-extension reference](../../../deepseek-llm-api-wire-extensions.md) lists the headers that remain. Both names stay reserved in the [extension registry](../../../../packages/llm/deepseek-llm-api-extensions/README.md), so `registerHeader` still rejects them.

`DeepSeekAdapterOptions.resolveUserId` is removed.

Affected: gateways that read either header to attribute or correlate requests, and code that constructs `DeepSeekAdapter` directly.

## Migration

1. In a gateway, stop requiring `x-deepseek-harness-user-id` and `x-deepseek-harness-session-id`. To identify a subagent request and its direct creator, read `x-deepseek-harness-session-type` and `x-deepseek-harness-subagent-parent-session-id`, which [`@deepseek-ai/dsh-session-log-deepseek`](../../../../packages/session/session-log-deepseek/README.md#subagent-headers) sends while it is mounted.
2. Remove the `resolveUserId` property from every `new DeepSeekAdapter({ ... })` call.
3. Send one request to a test endpoint and confirm that it carries neither header.
