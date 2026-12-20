---
kind: upgrade-guide
description: "Unsigned Windows Desktop packages no longer embed or enforce the mandatory-update policy configured in `.env.windows`."
---

# Unsigned Windows Desktop packages embed no mandatory-update policy

English | [中文](guide.zh.md)

## Change

`pnpm run package:desktop:win:x64:unsigned` previously required the selected mandatory-update origin in `.env.windows` and embedded the resulting policy. The installed application queried that service and enforced its blocking decisions.

Unsigned packages now omit the policy on Windows, as they already do on macOS and Linux. Unsigned packages also omit the update feed, so an unsigned package carries no update source: the installed application sends no update-feed or policy request, and no service response can block it. **Check for Updates…** reports a failed check.

The unsigned command no longer requires `DSH_DESKTOP_MANDATORY_UPDATE_TEST_ORIGIN`, `DSH_DESKTOP_MANDATORY_UPDATE_PROD_ORIGIN`, or `DSH_DESKTOP_MANDATORY_UPDATE_CONFIG`. A value in either origin setting has lost its effect: packaging prints `desktop package: unsigned packages embed no mandatory-update policy; ignoring <setting>` and continues. Signed and preparation-only builds are unchanged and still require the selected origin.

Affected: anyone who distributes unsigned Windows installers and relies on the policy service to block them.

## Migration

1. To build an unsigned Windows package, keep `DSH_DESKTOP_APP_ID` in `apps/desktop/.env.windows`. The mandatory-update settings may stay or be removed; the unsigned command does not use them.
2. To keep a Windows package under the mandatory-update policy, build it signed with `pnpm run package:desktop:win:x64` and the [signing configuration](../../../../apps/desktop/windows-signing/README.md#signing-configuration). To exercise the policy interface without a signed package, run the unpackaged application with a complete policy in `DSH_DESKTOP_MANDATORY_UPDATE_CONFIG`, as [mandatory update policy](../../../../apps/desktop/README.md#mandatory-update-policy) describes.
3. Run `pnpm run package:desktop:win:x64:unsigned --check`. Configuration validation no longer names a mandatory-update setting, and the command prints the notice above when an origin is set.
