import type { Plugin } from 'payload';
import type { CopecartPluginOptions } from './types.js';
/**
 * CopeCart IPN plugin — Payments collection + `/api/copecart/webhooks` endpoint.
 * Host supplies `secret` and optional Stripe-style `webhooks` handlers.
 */
export declare const copecartPlugin: (options?: CopecartPluginOptions) => Plugin;
//# sourceMappingURL=plugin.d.ts.map