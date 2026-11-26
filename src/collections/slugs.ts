import type { CopecartCollectionKey, CopecartPluginOptions } from '../types.js'

export const DEFAULT_COLLECTION_PREFIX = 'copecart'

export const DEFAULT_COLLECTION_BASE_SLUGS: Record<CopecartCollectionKey, string> = {
  payments: 'payments',
}

export const DEFAULT_ADMIN_GROUP = 'CopeCart'

export const DEFAULT_LABELS: Record<CopecartCollectionKey, { singular: string; plural: string }> = {
  payments: { singular: 'Payment', plural: 'Payments' },
}

export function resolveCollectionSlugs(
  options: CopecartPluginOptions = {},
): Record<CopecartCollectionKey, string> {
  const rawPrefix = options.collections?.prefix
  const prefix =
    typeof rawPrefix === 'string' && rawPrefix.trim() ? rawPrefix.trim() : DEFAULT_COLLECTION_PREFIX
  const overrides = options.collections?.slugs ?? {}

  const slugs = {} as Record<CopecartCollectionKey, string>
  for (const key of Object.keys(DEFAULT_COLLECTION_BASE_SLUGS) as CopecartCollectionKey[]) {
    const override = overrides[key]?.trim()
    slugs[key] = override || `${prefix}-${DEFAULT_COLLECTION_BASE_SLUGS[key]}`
  }
  return slugs
}

export function resolveAdminGroup(options: CopecartPluginOptions = {}): string | false {
  if (options.collections?.adminGroup === false) return false
  if (typeof options.collections?.adminGroup === 'string') {
    return options.collections.adminGroup
  }
  return DEFAULT_ADMIN_GROUP
}

export function resolveLabels(
  options: CopecartPluginOptions = {},
): Record<CopecartCollectionKey, { singular: string; plural: string }> {
  const out = { ...DEFAULT_LABELS }
  const overrides = options.collections?.labels ?? {}
  for (const key of Object.keys(DEFAULT_LABELS) as CopecartCollectionKey[]) {
    const label = overrides[key]
    if (!label) continue
    out[key] = {
      singular:
        typeof label.singular === 'string' ? label.singular : (DEFAULT_LABELS[key].singular),
      plural: typeof label.plural === 'string' ? label.plural : DEFAULT_LABELS[key].plural,
    }
  }
  return out
}
