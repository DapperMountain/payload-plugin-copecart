import type { CollectionConfig } from 'payload'

import type { CopecartCollectionKey } from '../types.js'
import { getCopecartOptions } from '../options-store.js'

export function slugOf(key: CopecartCollectionKey): string {
  return getCopecartOptions().collectionSlugs[key]
}

/** Local API / relationship target. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any -- host owns CollectionSlug
export function collectionOf(key: CopecartCollectionKey): any {
  return slugOf(key)
}

export function collectionAdmin(
  admin: NonNullable<CollectionConfig['admin']>,
): NonNullable<CollectionConfig['admin']> {
  const group = getCopecartOptions().adminGroup
  return {
    ...admin,
    ...(group === false ? {} : { group }),
  }
}
