import type { CopecartPluginOptions, ResolvedCopecartOptions } from './types.js'
import { resolveOptions } from './defaults.js'

let stored: ResolvedCopecartOptions | null = null

export function setCopecartOptions(options: CopecartPluginOptions): void {
  stored = resolveOptions(options)
}

/** Test helper — clears the process-wide options singleton. */
export function resetCopecartOptions(): void {
  stored = null
}

export function getCopecartOptions(): ResolvedCopecartOptions {
  if (!stored) {
    // Disabled placeholder so helpers can be imported without a secret.
    stored = resolveOptions({ enabled: false })
  }
  return stored
}
