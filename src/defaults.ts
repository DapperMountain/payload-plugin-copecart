import type { CopecartPluginOptions, ResolvedCopecartOptions } from './types.js'
import {
  resolveAdminGroup,
  resolveCollectionSlugs,
  resolveLabels,
} from './collections/slugs.js'

export const DEFAULT_ENDPOINT_PATH = '/copecart/webhooks'

export function resolveOptions(options: CopecartPluginOptions = {}): ResolvedCopecartOptions {
  const enabled = options.enabled !== false
  const secret = options.secret?.trim() ?? ''

  if (enabled && !secret) {
    throw new Error(
      '@dappermountain/payload-plugin-copecart: `secret` is required when the plugin is enabled. Pass the CopeCart IPN shared secret.',
    )
  }

  return {
    enabled,
    secret,
    processTestPayments: options.processTestPayments !== false,
    endpointPath: options.endpointPath?.trim() || DEFAULT_ENDPOINT_PATH,
    collectionSlugs: resolveCollectionSlugs(options),
    adminGroup: resolveAdminGroup(options),
    labels: resolveLabels(options),
    overrides: options.collections?.overrides ?? {},
    webhooks: options.webhooks,
  }
}
