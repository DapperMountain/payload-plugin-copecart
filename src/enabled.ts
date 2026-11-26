import type { Payload } from 'payload'

import { slugOf } from './collections/helpers.js'
import { getCopecartOptions } from './options-store.js'

/** True when the plugin is opted in and its collections are on this Payload config. */
export function isCopecartPluginEnabled(payload: Payload): boolean {
  if (!getCopecartOptions().enabled) return false
  const slug = slugOf('payments')
  return Boolean(payload.config.collections?.some((collection) => collection.slug === slug))
}
