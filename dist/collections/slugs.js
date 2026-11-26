export const DEFAULT_COLLECTION_PREFIX = 'copecart';
export const DEFAULT_COLLECTION_BASE_SLUGS = {
    payments: 'payments',
};
export const DEFAULT_ADMIN_GROUP = 'CopeCart';
export const DEFAULT_LABELS = {
    payments: { singular: 'Payment', plural: 'Payments' },
};
export function resolveCollectionSlugs(options = {}) {
    const rawPrefix = options.collections?.prefix;
    const prefix = typeof rawPrefix === 'string' && rawPrefix.trim() ? rawPrefix.trim() : DEFAULT_COLLECTION_PREFIX;
    const overrides = options.collections?.slugs ?? {};
    const slugs = {};
    for (const key of Object.keys(DEFAULT_COLLECTION_BASE_SLUGS)) {
        const override = overrides[key]?.trim();
        slugs[key] = override || `${prefix}-${DEFAULT_COLLECTION_BASE_SLUGS[key]}`;
    }
    return slugs;
}
export function resolveAdminGroup(options = {}) {
    if (options.collections?.adminGroup === false)
        return false;
    if (typeof options.collections?.adminGroup === 'string') {
        return options.collections.adminGroup;
    }
    return DEFAULT_ADMIN_GROUP;
}
export function resolveLabels(options = {}) {
    const out = { ...DEFAULT_LABELS };
    const overrides = options.collections?.labels ?? {};
    for (const key of Object.keys(DEFAULT_LABELS)) {
        const label = overrides[key];
        if (!label)
            continue;
        out[key] = {
            singular: typeof label.singular === 'string' ? label.singular : (DEFAULT_LABELS[key].singular),
            plural: typeof label.plural === 'string' ? label.plural : DEFAULT_LABELS[key].plural,
        };
    }
    return out;
}
