import type { Config, Plugin } from 'payload'

import { buildCopecartCollections } from './collections/index.js'
import { buildWebhooksEndpoint } from './endpoints/webhooks.js'
import { getCopecartOptions, setCopecartOptions } from './options-store.js'
import type { CopecartPluginOptions } from './types.js'

/**
 * CopeCart IPN plugin — Payments collection + `/api/copecart/webhooks` endpoint.
 * Host supplies `secret` and optional Stripe-style `webhooks` handlers.
 */
export const copecartPlugin =
  (options: CopecartPluginOptions = {}): Plugin =>
  (config: Config): Config => {
    setCopecartOptions(options)
    const resolved = getCopecartOptions()

    if (!resolved.enabled) return config

    return {
      ...config,
      collections: [...(config.collections ?? []), ...buildCopecartCollections()],
      endpoints: [...(config.endpoints ?? []), buildWebhooksEndpoint()],
    }
  }
