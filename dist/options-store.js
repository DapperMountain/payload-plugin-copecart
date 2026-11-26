import { resolveOptions } from './defaults.js';
let stored = null;
export function setCopecartOptions(options) {
    stored = resolveOptions(options);
}
/** Test helper — clears the process-wide options singleton. */
export function resetCopecartOptions() {
    stored = null;
}
export function getCopecartOptions() {
    if (!stored) {
        // Disabled placeholder so helpers can be imported without a secret.
        stored = resolveOptions({ enabled: false });
    }
    return stored;
}
