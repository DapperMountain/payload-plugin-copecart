import { buildPaymentsCollection } from './Payments/index.js';
export function buildCopecartCollections() {
    return [buildPaymentsCollection()];
}
export { buildPaymentsCollection };
