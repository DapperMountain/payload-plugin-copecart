function asString(value) {
    if (typeof value === 'string' && value.length)
        return value;
    if (typeof value === 'number' && Number.isFinite(value))
        return String(value);
    return null;
}
function asNumber(value) {
    if (typeof value === 'number' && Number.isFinite(value))
        return value;
    if (typeof value === 'string' && value.trim() && !Number.isNaN(Number(value))) {
        return Number(value);
    }
    return null;
}
function asBoolean(value) {
    return value === true || value === 'true';
}
export function normalizeIpnPayload(ipn) {
    return {
        transactionId: asString(ipn.transaction_id),
        eventType: asString(ipn.event_type),
        orderId: asString(ipn.order_id),
        productId: asString(ipn.product_id),
        productName: asString(ipn.product_name),
        transactionType: asString(ipn.transaction_type),
        paymentStatus: asString(ipn.payment_status),
        paymentMethod: asString(ipn.payment_method),
        paymentPlan: asString(ipn.payment_plan),
        transactionAmount: asNumber(ipn.transaction_amount),
        transactionCurrency: asString(ipn.transaction_currency),
        buyerEmail: asString(ipn.buyer_email),
        buyerId: asString(ipn.buyer_id),
        testPayment: asBoolean(ipn.test_payment),
        isUpsell: asBoolean(ipn.is_upsell),
        isAddon: asBoolean(ipn.is_addon),
        isCancelledFor: asString(ipn.is_cancelled_for),
        transactionDate: asString(ipn.transaction_date),
        quantity: asNumber(ipn.quantity),
        rateNumber: asNumber(ipn.rate_number),
        raw: ipn,
    };
}
export function parseIpnJson(rawBody) {
    const parsed = JSON.parse(rawBody);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        throw new Error('IPN body must be a JSON object');
    }
    return parsed;
}
