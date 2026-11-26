---
name: payload-plugin-copecart
description: >-
  @dappermountain/payload-plugin-copecart — CopeCart IPN webhooks, Payments
  Admin collection, and Stripe-style host handlers for Payload CMS.
  Use when editing this plugin package or wiring it into a host config.
---

# Payload plugin: CopeCart

Read this skill **before** [`payload-overrides`](../payload-overrides/SKILL.md) and the vendored [`payload`](../payload/SKILL.md) skill when changing this package or integrating it.

The full implementer guide is the root [README.md](../../../README.md). This skill is the short map. Root [`AGENTS.md`](../../../AGENTS.md) covers layout and sync commands.

## Package

- npm / GitHub: `@dappermountain/payload-plugin-copecart`
- Entry: `copecartPlugin`; types from `./types`
- Peers: `payload` ^4 / ^4.0.0-beta.1
- Ships `dist/` for GitHub installs (Bun may skip `prepare`). Source uses `.js` specifiers (`NodeNext`).
- **IPN only** — no CopeCart REST API. Catalog: [IPN_CopeCart_v_1.6.7](https://s3.eu-central-1.amazonaws.com/shared.copecart.com/IPN_CopeCart_v_1.6.7_.pdf).

## Host wiring

```ts
import { copecartPlugin } from '@dappermountain/payload-plugin-copecart'

plugins: [
  copecartPlugin({
    secret: process.env.COPECART_IPN_SECRET!,
    processTestPayments: process.env.NODE_ENV !== 'production',
    webhooks: {
      'payment.made': async ({ req, ipn, payment }) => {
        // Host maps product_id → entitlement
      },
    },
  }),
]
```

CopeCart dashboard: IPN URL `{serverURL}/api/copecart/webhooks`; shared secret must match `secret`.

Checklist: [reference/host-wiring.md](reference/host-wiring.md).

## Collections

| Key | Default slug | Role |
| --- | --- | --- |
| payments | `copecart-payments` | One row per IPN; `raw` JSON + promoted fields |

Slug and Admin labels are configurable via `collections.slugs` / `collections.labels`. REST create/update/delete are denied; the IPN endpoint writes with `overrideAccess`.

Details: [reference/collections.md](reference/collections.md).

## IPN flow

1. `POST /api/copecart/webhooks` with raw body
2. Verify `X-Copecart-Signature` (HMAC-SHA256, Base64)
3. Normalize + upsert payment (idempotent on CopeCart order/event identity)
4. Invoke host `webhooks` map or catch-all handler
5. Respond with plain-text **`OK`** (required by CopeCart)

Failed signatures → **401** (no `OK`). Persistence failure → **500** (CopeCart retries). Host webhook throws are stored on `processError`; response is still **`OK`**.

## More detail

- [reference/collections.md](reference/collections.md)
- [reference/host-wiring.md](reference/host-wiring.md)
- Root [README.md](../../../README.md)
