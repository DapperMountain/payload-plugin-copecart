import type { CopecartCollectionKey, CopecartPluginOptions } from '../types.js';
export declare const DEFAULT_COLLECTION_PREFIX = "copecart";
export declare const DEFAULT_COLLECTION_BASE_SLUGS: Record<CopecartCollectionKey, string>;
export declare const DEFAULT_ADMIN_GROUP = "CopeCart";
export declare const DEFAULT_LABELS: Record<CopecartCollectionKey, {
    singular: string;
    plural: string;
}>;
export declare function resolveCollectionSlugs(options?: CopecartPluginOptions): Record<CopecartCollectionKey, string>;
export declare function resolveAdminGroup(options?: CopecartPluginOptions): string | false;
export declare function resolveLabels(options?: CopecartPluginOptions): Record<CopecartCollectionKey, {
    singular: string;
    plural: string;
}>;
//# sourceMappingURL=slugs.d.ts.map