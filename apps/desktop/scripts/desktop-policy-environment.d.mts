/** Required deployment-selected metadata for mandatory-update policy requests. */
export interface DesktopPolicyEnvironment {
  origin: string
  allowedPageOrigins: string[]
  allowedAuthOrigins?: string[]
  authentication: 'anonymous' | 'feishu-test'
  [key: string]: unknown
}

/**
 * Name the mandatory-update origin settings that hold a value, so an unsigned build can report the ones it leaves unused.
 * @param environment File-owned release settings.
 * @returns Setting names, test before production.
 */
export function configuredDesktopPolicyOrigins(environment: NodeJS.ProcessEnv): string[]

/**
 * Resolve policy settings before artifact preparation or signing.
 * @param environment File-owned release settings; only the selected origin is required.
 * @returns Policy metadata with deployment-selected origin and authentication.
 */
export function resolveDesktopPolicyEnvironment(environment: NodeJS.ProcessEnv): DesktopPolicyEnvironment
