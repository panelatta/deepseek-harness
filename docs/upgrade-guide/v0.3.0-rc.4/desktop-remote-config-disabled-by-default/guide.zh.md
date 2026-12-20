---
kind: upgrade-guide
description: "除非 profile patch 把 `remote-config` 行设置为 `disabled: false`，否则 Desktop 不再获取远程配置。"
---

# Desktop 仅在 profile patch 启用后获取远程配置

[English](guide.md) | 中文

## 变更

此前，私有 Desktop Host bundle 以 `disabled: false` 插入 `remote-config` 行。Desktop 在启动时请求 `https://harness.deepseek.com/api/v0/config`，之后大约每 20 分钟请求一次。每个请求携带 `X-Harness-Anonymous-User-Id` 请求头；账号资料 ID 可用时，还携带 `X-Harness-User-Hash`。该插件提供 `ctx.remoteConfig`。

现在，该 bundle 以 `disabled: true` 插入此行。在后续 patch 层设置 `disabled: false` 之前，Desktop 不发送配置请求，也不提供 `ctx.remoteConfig`。[插件及其配置项](../../../../packages/boot/remote-config/README.zh.md#use-this-package)不变。CLI 和 Web 组合从未包含此行。

对此行设置了 `disabled` 的 profile patch 含义不变。只为此行提供 `config` 的 profile patch 不再生效：此行保持禁用，在 patch 同时设置 `disabled: false` 之前，其中的配置不会被使用。Desktop 不会报告这样的 patch。

受影响方：依赖远程配置的 Desktop 用户、配置了 `remote-config` 但未设置 `disabled` 的 profile patch，以及注入 `remoteConfig` 的插件。

## 迁移

1. 如需继续获取配置，在 `$DSH_HOME/profiles/desktop/cordis.patch.yml` 中把此行设置为 `disabled: false`，与 patch 已为此行提供的 `config` 写在同一个条目中：

   ```yaml
   - id: remote-config
     disabled: false
   ```

2. 如需保持关闭，无需修改。已有的 `disabled: true` 覆盖可以保留，也可以删除。使用默认 JSON 存储后端时，上次获取的配置仍保留在 `$DSH_HOME/storages/remote_config/snapshots/current.json` 中；Desktop 不再读取该文件，删除它即可清除这些配置。
3. 声明 `inject: ['remoteConfig']` 的插件只在此行启用时启动。插件在没有该服务时也需要运行的，使用 `ctx.get('remoteConfig')` 读取服务。
4. 如需确认配置获取已运行，退出 Desktop，删除第 2 步中的快照文件，再启动 Desktop：首次请求成功后，该文件会重新写入。此行禁用时，该文件不会写入。
