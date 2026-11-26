import type { CopecartIpnPayload } from './catalog.js';
/** Promoted Admin fields derived from an IPN body. */
export type NormalizedPaymentFields = {
    transactionId: string | null;
    eventType: string | null;
    orderId: string | null;
    productId: string | null;
    productName: string | null;
    transactionType: string | null;
    paymentStatus: string | null;
    paymentMethod: string | null;
    paymentPlan: string | null;
    transactionAmount: number | null;
    transactionCurrency: string | null;
    buyerEmail: string | null;
    buyerId: string | null;
    testPayment: boolean;
    isUpsell: boolean;
    isAddon: boolean;
    isCancelledFor: string | null;
    transactionDate: string | null;
    quantity: number | null;
    rateNumber: number | null;
    raw: CopecartIpnPayload;
};
export declare function normalizeIpnPayload(ipn: CopecartIpnPayload): NormalizedPaymentFields;
export declare function parseIpnJson(rawBody: string): CopecartIpnPayload;
//# sourceMappingURL=normalize.d.ts.map