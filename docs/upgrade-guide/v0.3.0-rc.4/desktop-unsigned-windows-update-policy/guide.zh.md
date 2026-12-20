---
kind: upgrade-guide
description: "未签名的 Windows Desktop 安装包不再内嵌或执行 `.env.windows` 中配置的强制更新策略。"
---

# 未签名的 Windows Desktop 安装包不内嵌强制更新策略

[English](guide.md) | 中文

## 变更

此前，`pnpm run package:desktop:win:x64:unsigned` 要求在 `.env.windows` 中填写所选部署的强制更新源站，并将得到的策略写入安装包。安装后的应用会请求该服务，并执行它返回的阻断决定。

现在，Windows 上的未签名安装包省略该策略，与 macOS 和 Linux 上的未签名安装包一致。未签名安装包同样省略更新源，因此它不携带任何更新来源：安装后的应用不发送更新源请求，也不发送策略请求，任何服务响应都无法阻断它。**检查更新…** 会报告检查失败。

未签名命令不再要求 `DSH_DESKTOP_MANDATORY_UPDATE_TEST_ORIGIN`、`DSH_DESKTOP_MANDATORY_UPDATE_PROD_ORIGIN` 或 `DSH_DESKTOP_MANDATORY_UPDATE_CONFIG`。两个源站配置项中填写的值不再生效：打包输出 `desktop package: unsigned packages embed no mandatory-update policy; ignoring <setting>` 后继续。签名构建和仅准备构建不变，仍要求所选源站。

受影响方：分发未签名 Windows 安装包并依赖策略服务阻断它们的人。

## 迁移

1. 构建未签名 Windows 安装包时，在 `apps/desktop/.env.windows` 中保留 `DSH_DESKTOP_APP_ID`。强制更新配置可以保留，也可以删除；未签名命令不使用它们。
2. 如需让 Windows 安装包继续受强制更新策略约束，使用 `pnpm run package:desktop:win:x64` 和[签名配置](../../../../apps/desktop/windows-signing/README.zh.md#signing-configuration)构建签名安装包。如需在没有签名安装包的情况下检查策略界面，在 `DSH_DESKTOP_MANDATORY_UPDATE_CONFIG` 中提供完整策略并运行未打包应用，见[强制更新策略](../../../../apps/desktop/README.zh.md#mandatory-update-policy)。
3. 运行 `pnpm run package:desktop:win:x64:unsigned --check`。配置校验不再提及强制更新配置项；填写了源站时，命令会输出上述提示。
