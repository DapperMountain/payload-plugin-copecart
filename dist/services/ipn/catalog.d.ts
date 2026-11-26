/**
 * CopeCart IPN parameter catalog — IPN_CopeCart_v_1.6.7.
 * Enums preserve vendor spellings (e.g. successed_refunded, cancelation_reason).
 */
export declare const COPECART_EVENT_TYPES: readonly ["payment.made", "payment.trial", "payment.failed", "payment.pending", "payment.refunded", "payment.charged_back", "payment.recurring.cancelled", "payment.recurring.upcoming"];
export type CopecartEventType = (typeof COPECART_EVENT_TYPES)[number];
export declare const COPECART_PAYMENT_STATUSES: readonly ["paid", "pending", "trial", "failed", "upcoming", "successed_refunded", "failed_refunded", "chargeback_succeeded", "chargeback_failed", "failed_as_chargeback", "test_paid", "test_trial", "test_successed_refunded"];
export declare const COPECART_TRANSACTION_TYPES: readonly ["sale", "refund", "chargeback"];
export declare const COPECART_PAYMENT_METHODS: readonly ["credit_card", "sepa", "sofort", "paypal", "invoice", "test"];
export declare const COPECART_PAYMENT_PLANS: readonly ["one_time_payment", "breakdown_payment", "abonnement"];
export declare const COPECART_PRODUCT_TYPES: readonly ["digital", "electronic_book", "event", "physical", "printed_book", "services"];
export declare const COPECART_FREQUENCIES: readonly ["daily", "weekly", "biweekly", "monthly", "quarterly", "half_yearly", "yearly"];
export declare const COPECART_ORDER_SOURCES: readonly ["shopping_cart", "phone_offer"];
/** Loose IPN body — all PDF fields optional at parse time; extras kept via passthrough. */
export type CopecartIpnPayload = {
    event_type?: string;
    order_id?: string;
    transaction_id?: string;
    product_id?: string;
    product_name?: string;
    product_type?: string;
    product_internal_name?: string;
    transaction_type?: string;
    payment_status?: string;
    payment_method?: string;
    payment_plan?: string;
    transaction_amount?: number;
    transaction_earned_amount?: number;
    transaction_vat_amount?: number;
    transaction_currency?: string;
    transaction_date?: string;
    transaction_processed_at?: string;
    buyer_email?: string;
    buyer_id?: string;
    buyer_firstname?: string;
    buyer_lastname?: string;
    test_payment?: boolean;
    is_upsell?: boolean;
    is_addon?: boolean;
    is_cancelled_for?: string;
    quantity?: number;
    rate_number?: number;
    [key: string]: unknown;
};
export declare function isCopecartEventType(value: unknown): value is CopecartEventType;
export declare function isTestIpn(ipn: CopecartIpnPayload): boolean;
//# sourceMappingURL=catalog.d.ts.map