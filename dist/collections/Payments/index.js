import { collectionAdmin, slugOf } from '../helpers.js';
import { getCopecartOptions } from '../../options-store.js';
import { COPECART_EVENT_TYPES, COPECART_PAYMENT_METHODS, COPECART_PAYMENT_PLANS, COPECART_PAYMENT_STATUSES, COPECART_TRANSACTION_TYPES, } from '../../services/ipn/catalog.js';
import { access } from './access.js';
function selectOptions(values) {
    return values.map((value) => ({ label: value, value }));
}
function defaultFields() {
    return [
        {
            name: 'transactionId',
            type: 'text',
            index: true,
            admin: { description: 'CopeCart transaction_id' },
        },
        {
            name: 'eventType',
            type: 'select',
            index: true,
            options: selectOptions(COPECART_EVENT_TYPES),
            admin: { description: 'IPN event_type' },
        },
        {
            name: 'orderId',
            type: 'text',
            index: true,
            admin: { description: 'CopeCart order_id' },
        },
        {
            type: 'row',
            fields: [
                { name: 'productId', type: 'text', index: true, admin: { width: '50%' } },
                { name: 'productName', type: 'text', admin: { width: '50%' } },
            ],
        },
        {
            type: 'row',
            fields: [
                {
                    name: 'transactionType',
                    type: 'select',
                    options: selectOptions(COPECART_TRANSACTION_TYPES),
                    admin: { width: '33%' },
                },
                {
                    name: 'paymentStatus',
                    type: 'select',
                    options: selectOptions(COPECART_PAYMENT_STATUSES),
                    admin: { width: '33%' },
                },
                {
                    name: 'paymentMethod',
                    type: 'select',
                    options: selectOptions(COPECART_PAYMENT_METHODS),
                    admin: { width: '34%' },
                },
            ],
        },
        {
            name: 'paymentPlan',
            type: 'select',
            options: selectOptions(COPECART_PAYMENT_PLANS),
        },
        {
            type: 'row',
            fields: [
                { name: 'transactionAmount', type: 'number', admin: { width: '33%' } },
                { name: 'transactionCurrency', type: 'text', admin: { width: '33%' } },
                { name: 'quantity', type: 'number', admin: { width: '34%' } },
            ],
        },
        {
            type: 'row',
            fields: [
                { name: 'buyerEmail', type: 'email', index: true, admin: { width: '50%' } },
                { name: 'buyerId', type: 'text', admin: { width: '50%' } },
            ],
        },
        {
            type: 'row',
            fields: [
                { name: 'testPayment', type: 'checkbox', defaultValue: false, admin: { width: '33%' } },
                { name: 'isUpsell', type: 'checkbox', defaultValue: false, admin: { width: '33%' } },
                { name: 'isAddon', type: 'checkbox', defaultValue: false, admin: { width: '34%' } },
            ],
        },
        { name: 'rateNumber', type: 'number' },
        { name: 'transactionDate', type: 'date', admin: { date: { pickerAppearance: 'dayAndTime' } } },
        {
            name: 'isCancelledFor',
            type: 'date',
            admin: {
                description: 'Access should stop on this day (is_cancelled_for)',
                date: { pickerAppearance: 'dayOnly' },
            },
        },
        {
            name: 'processedAt',
            type: 'date',
            admin: { date: { pickerAppearance: 'dayAndTime' }, readOnly: true },
        },
        {
            name: 'processError',
            type: 'textarea',
            admin: { description: 'Last host webhook error, if any' },
        },
        {
            name: 'raw',
            type: 'json',
            required: true,
            admin: {
                description: 'Full CopeCart IPN JSON body',
            },
        },
    ];
}
export function buildPaymentsCollection() {
    const options = getCopecartOptions();
    const labels = options.labels.payments;
    const override = options.overrides.payments;
    const fields = override?.fields ? override.fields({ defaultFields: defaultFields() }) : defaultFields();
    return {
        slug: slugOf('payments'),
        labels: {
            singular: labels.singular,
            plural: labels.plural,
        },
        access,
        admin: collectionAdmin({
            useAsTitle: 'transactionId',
            defaultColumns: [
                'transactionId',
                'eventType',
                'orderId',
                'buyerEmail',
                'paymentStatus',
                'transactionAmount',
                'testPayment',
                'processedAt',
            ],
            description: 'CopeCart Instant Payment Notifications (one row per IPN delivery).',
        }),
        // Idempotency: same transaction + event should not create duplicates
        indexes: [
            {
                fields: ['transactionId', 'eventType'],
                unique: true,
            },
        ],
        fields,
    };
}
