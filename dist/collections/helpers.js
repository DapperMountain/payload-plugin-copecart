import { getCopecartOptions } from '../options-store.js';
export function slugOf(key) {
    return getCopecartOptions().collectionSlugs[key];
}
/** Local API / relationship target. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any -- host owns CollectionSlug
export function collectionOf(key) {
    return slugOf(key);
}
export function collectionAdmin(admin) {
    const group = getCopecartOptions().adminGroup;
    return {
        ...admin,
        ...(group === false ? {} : { group }),
    };
}
