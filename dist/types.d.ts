import type { CollectionConfig, PayloadRequest } from 'payload';
import type { CopecartEventType, CopecartIpnPayload } from './services/ipn/catalog.js';
export type CopecartCollectionKey = 'payments';
export type FieldsOverride = (args: {
    defaultFields: CollectionConfig['fields'];
}) => CollectionConfig['fields'];
export type CopecartCollectionOverride = {
    fields?: FieldsOverride;
};
export type CopecartCollectionLabels = {
    singular?: string | Record<string, string>;
    plural?: string | Record<string, string>;
};
export type CopecartWebhookArgs = {
    req: PayloadRequest;
    ipn: CopecartIpnPayload;
    payment: Record<string, unknown>;
};
export type CopecartWebhookHandler = (args: CopecartWebhookArgs) => void | Promise<void>;
export type CopecartPluginOptions = {
    /** When false, plugin does not register collections or endpoints. Default true. */
    enabled?: boolean;
    /** Shared secret from CopeCart IPN settings. Required when enabled. */
    secret?: string;
    /**
     * When false, test IPNs are stored but host `webhooks` are skipped.
     * Default true.
     */
    processTestPayments?: boolean;
    /** Payload endpoint path (under `/api`). Default `/copecart/webhooks`. */
    endpointPath?: string;
    collections?: {
        prefix?: string;
        slugs?: Partial<Record<CopecartCollectionKey, string>>;
        adminGroup?: string | false;
        labels?: Partial<Record<CopecartCollectionKey, CopecartCollectionLabels>>;
        overrides?: Partial<Record<CopecartCollectionKey, CopecartCollectionOverride>>;
    };
    /**
     * Stripe-style handlers: map by `event_type`, or a single catch-all function.
     */
    webhooks?: Partial<Record<CopecartEventType, CopecartWebhookHandler>> | CopecartWebhookHandler;
};
export type ResolvedCopecartOptions = {
    enabled: boolean;
    secret: string;
    processTestPayments: boolean;
    endpointPath: string;
    collectionSlugs: Record<CopecartCollectionKey, string>;
    adminGroup: string | false;
    labels: Record<CopecartCollectionKey, {
        singular: string;
        plural: string;
    }>;
    overrides: Partial<Record<CopecartCollectionKey, CopecartCollectionOverride>>;
    webhooks?: CopecartPluginOptions['webhooks'];
};
export type { CopecartEventType, CopecartIpnPayload };
//# sourceMappingURL=types.d.ts.map