import type { CollectionConfig } from 'payload'

import { buildPaymentsCollection } from './Payments/index.js'

export function buildCopecartCollections(): CollectionConfig[] {
  return [buildPaymentsCollection()]
}

export { buildPaymentsCollection }
