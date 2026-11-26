import type { CollectionConfig } from 'payload';
import type { CopecartCollectionKey } from '../types.js';
export declare function slugOf(key: CopecartCollectionKey): string;
/** Local API / relationship target. */
export declare function collectionOf(key: CopecartCollectionKey): any;
export declare function collectionAdmin(admin: NonNullable<CollectionConfig['admin']>): NonNullable<CollectionConfig['admin']>;
//# sourceMappingURL=helpers.d.ts.map