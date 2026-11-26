/**
 * CopeCart IPN parameter catalog — IPN_CopeCart_v_1.6.7.
 * Enums preserve vendor spellings (e.g. successed_refunded, cancelation_reason).
 */
export const COPECART_EVENT_TYPES = [
    'payment.made',
    'payment.trial',
    'payment.failed',
    'payment.pending',
    'payment.refunded',
    'payment.charged_back',
    'payment.recurring.cancelled',
    'payment.recurring.upcoming',
];
export const COPECART_PAYMENT_STATUSES = [
    'paid',
    'pending',
    'trial',
    'failed',
    'upcoming',
    'successed_refunded',
    'failed_refunded',
    'chargeback_succeeded',
    'chargeback_failed',
    'failed_as_chargeback',
    'test_paid',
    'test_trial',
    'test_successed_refunded',
];
export const COPECART_TRANSACTION_TYPES = ['sale', 'refund', 'chargeback'];
export const COPECART_PAYMENT_METHODS = [
    'credit_card',
    'sepa',
    'sofort',
    'paypal',
    'invoice',
    'test',
];
export const COPECART_PAYMENT_PLANS = [
    'one_time_payment',
    'breakdown_payment',
    'abonnement',
];
export const COPECART_PRODUCT_TYPES = [
    'digital',
    'electronic_book',
    'event',
    'physical',
    'printed_book',
    'services',
];
export const COPECART_FREQUENCIES = [
    'daily',
    'weekly',
    'biweekly',
    'monthly',
    'quarterly',
    'half_yearly',
    'yearly',
];
export const COPECART_ORDER_SOURCES = ['shopping_cart', 'phone_offer'];
export function isCopecartEventType(value) {
    return typeof value === 'string' && COPECART_EVENT_TYPES.includes(value);
}
export function isTestIpn(ipn) {
    if (ipn.test_payment === true)
        return true;
    const status = ipn.payment_status;
    return typeof status === 'string' && status.startsWith('test_');
}
