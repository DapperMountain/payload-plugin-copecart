import type { PayloadRequest } from 'payload';
import { type CopecartIpnPayload } from './catalog.js';
/**
 * Persist an IPN as a payment row (idempotent on transactionId + eventType),
 * then invoke the host webhook when appropriate.
 */
export declare function ingestIpn(args: {
    req: PayloadRequest;
    ipn: CopecartIpnPayload;
}): Promise<{
    payment: Record<string, unknown>;
    created: boolean;
    skippedWebhook: boolean;
}>;
//# sourceMappingURL=ingest.d.ts.map