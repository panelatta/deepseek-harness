---
kind: upgrade-guide
description: "Desktop no longer retrieves remote configuration unless a profile patch sets `disabled: false` on the `remote-config` row."
---

# Desktop retrieves remote configuration only after a profile patch enables it

English | [中文](guide.zh.md)

## Change

The private Desktop Host bundle previously inserted the `remote-config` row with `disabled: false`. Desktop requested `https://harness.deepseek.com/api/v0/config` at startup and about every 20 minutes afterwards. Each request carried the `X-Harness-Anonymous-User-Id` header and, when the account profile ID was available, `X-Harness-User-Hash`. The plugin provided `ctx.remoteConfig`.

The bundle now inserts the row with `disabled: true`. Desktop sends no configuration request and provides no `ctx.remoteConfig` until a later patch layer sets `disabled: false`. The [plugin and its settings](../../../../packages/boot/remote-config/README.md#use-this-package) are unchanged. The CLI and Web compositions never included the row.

A profile patch that sets `disabled` on the row keeps its meaning. A profile patch that supplies only `config` for the row has lost its effect: the row stays disabled, and its settings are unused until the patch also sets `disabled: false`. Desktop does not report such a patch.

Affected: Desktop users who rely on remote configuration, profile patches that configure `remote-config` without setting `disabled`, and plugins that inject `remoteConfig`.

## Migration

1. To keep retrieval, set `disabled: false` on the row in `$DSH_HOME/profiles/desktop/cordis.patch.yml`, next to any `config` the patch already supplies:

   ```yaml
   - id: remote-config
     disabled: false
   ```

2. To leave retrieval off, change nothing. A `disabled: true` override may stay or be removed. With the default JSON storage backend, the last retrieved settings remain in `$DSH_HOME/storages/remote_config/snapshots/current.json`; Desktop no longer reads that file, and deleting it removes them.
3. A plugin that declares `inject: ['remoteConfig']` starts only where the row is enabled. Read the service with `ctx.get('remoteConfig')` when the plugin must also run without it.
4. To confirm that retrieval runs, quit Desktop, delete the snapshot file named in step 2, and start Desktop: the file is written again after the first successful request. With the row disabled, the file is not written.
