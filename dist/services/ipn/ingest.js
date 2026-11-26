import { collectionOf } from '../../collections/helpers.js';
import { getCopecartOptions } from '../../options-store.js';
import { isCopecartEventType, isTestIpn } from './catalog.js';
import { normalizeIpnPayload } from './normalize.js';
function resolveWebhookHandler(eventType) {
    const { webhooks } = getCopecartOptions();
    if (!webhooks)
        return undefined;
    if (typeof webhooks === 'function')
        return webhooks;
    if (eventType && isCopecartEventType(eventType)) {
        return webhooks[eventType];
    }
    return undefined;
}
/**
 * Persist an IPN as a payment row (idempotent on transactionId + eventType),
 * then invoke the host webhook when appropriate.
 */
export async function ingestIpn(args) {
    const { req, ipn } = args;
    const options = getCopecartOptions();
    const normalized = normalizeIpnPayload(ipn);
    const paymentsSlug = collectionOf('payments');
    const existing = await req.payload.find({
        collection: paymentsSlug,
        where: {
            and: [
                { transactionId: { equals: normalized.transactionId ?? '' } },
                { eventType: { equals: normalized.eventType ?? '' } },
            ],
        },
        limit: 1,
        depth: 0,
        overrideAccess: true,
        req,
    });
    const data = {
        ...normalized,
        processedAt: new Date().toISOString(),
        processError: null,
    };
    let payment;
    let created = false;
    if (existing.docs[0]) {
        payment = (await req.payload.update({
            collection: paymentsSlug,
            id: existing.docs[0].id,
            data,
            depth: 0,
            overrideAccess: true,
            req,
        }));
    }
    else {
        created = true;
        payment = (await req.payload.create({
            collection: paymentsSlug,
            data,
            depth: 0,
            overrideAccess: true,
            req,
        }));
    }
    const test = isTestIpn(ipn);
    const skipWebhook = test && !options.processTestPayments;
    if (skipWebhook) {
        return { payment, created, skippedWebhook: true };
    }
    const handler = resolveWebhookHandler(normalized.eventType);
    if (!handler) {
        return { payment, created, skippedWebhook: false };
    }
    try {
        await handler({ req, ipn, payment });
    }
    catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        await req.payload.update({
            collection: paymentsSlug,
            id: payment.id,
            data: { processError: message },
            depth: 0,
            overrideAccess: true,
            req,
        });
        // Persist succeeded — return OK to CopeCart; error is on the row for replay.
    }
    return { payment, created, skippedWebhook: false };
}
