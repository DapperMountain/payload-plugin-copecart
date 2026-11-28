# `@dappermountain/payload-plugin-copecart`

Payload CMS 4 plugin for **CopeCart Instant Payment Notifications (IPN)**.

CopeCart has **no REST API**. This plugin:

1. Exposes `POST /api/copecart/webhooks` (Stripe-aligned path shape)
2. Verifies `X-Copecart-Signature` (HMAC-SHA256 of the **raw** body, Base64)
3. Responds with plain-text **`OK`** on success (required by CopeCart)
4. Stores each IPN in a configurable **Payments** collection (`raw` + promoted fields)
5. Invokes host `webhooks` handlers (Stripe-style), product-agnostic

IPN parameter catalog: [IPN_CopeCart_v_1.6.7](https://s3.eu-central-1.amazonaws.com/shared.copecart.com/IPN_CopeCart_v_1.6.7_.pdf).

## Install

```bash
bun add @dappermountain/payload-plugin-copecart
```

## Basic usage

```ts
import { buildConfig } from 'payload'
import { copecartPlugin } from '@dappermountain/payload-plugin-copecart'

export default buildConfig({
  plugins: [
    copecartPlugin({
      secret: process.env.COPECART_IPN_SECRET!,
    }),
  ],
})
```

### Options

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `secret` * | `string` | — | Shared secret from CopeCart IPN settings. Required when enabled. |
| `enabled` | `boolean` | `true` | When `false`, collections and endpoints are not registered. |
| `processTestPayments` | `boolean` | `true` | When `false`, test IPNs are stored but host `webhooks` are skipped. |
| `endpointPath` | `string` | `/copecart/webhooks` | Payload endpoint path (under `/api`). |
| `collections` | `object` | — | Slugs, labels, admin group, and field overrides for Payments. |
| `webhooks` | `object` or `function` | `undefined` | Per-event handlers map, or a single catch-all function (same shape as [`@payloadcms/plugin-stripe`](https://payloadcms.com/docs/plugins/stripe)). |

\* Required when the plugin is enabled.

## Webhooks

Handlers run after the IPN is verified and persisted. Each handler receives `{ req, ipn, payment }`. Pass either an **object** keyed by `event_type`, or a **single function** for every event — not both.

### Per-event handlers

```ts
copecartPlugin({
  secret: process.env.COPECART_IPN_SECRET!,
  processTestPayments: process.env.NODE_ENV !== 'production',
  webhooks: {
    'payment.made': async ({ req, ipn, payment }) => {
      // Host: map product_id → entitlement
    },
    'payment.refunded': async ({ req, ipn, payment }) => {},
    'payment.charged_back': async ({ req, ipn, payment }) => {},
    'payment.recurring.cancelled': async ({ req, ipn, payment }) => {},
  },
})
```

Only listed event types invoke a handler. Unknown or unlisted types are ignored after persistence.

### Catch-all handler

Pass a function to receive every IPN. Branch on `ipn.event_type` yourself:

```ts
copecartPlugin({
  secret: process.env.COPECART_IPN_SECRET!,
  webhooks: async ({ req, ipn, payment }) => {
    switch (ipn.event_type) {
      case 'payment.made': {
        // enroll / grant entitlement
        break
      }
      case 'payment.refunded':
      case 'payment.charged_back': {
        // revoke entitlement
        break
      }
      default: {
        // payment.trial, payment.failed, payment.pending,
        // payment.recurring.upcoming, or any future type
        break
      }
    }
  },
})
```

### Event types

| `event_type` | Typical use |
| --- | --- |
| `payment.made` | Successful payment / enrollment |
| `payment.trial` | Trial started |
| `payment.failed` | Payment failed |
| `payment.pending` | Payment pending |
| `payment.refunded` | Refund |
| `payment.charged_back` | Chargeback |
| `payment.recurring.cancelled` | Subscription cancelled |
| `payment.recurring.upcoming` | Upcoming recurring charge |

Full field catalog: [IPN_CopeCart_v_1.6.7](https://s3.eu-central-1.amazonaws.com/shared.copecart.com/IPN_CopeCart_v_1.6.7_.pdf).

## CopeCart dashboard

| Setting | Value |
| --- | --- |
| IPN URL | `{serverURL}/api/copecart/webhooks` |
| Shared secret | Same value as `secret` / `COPECART_IPN_SECRET` |

## Response & retries

CopeCart treats the call as successful only when the response body is exactly **`OK`** (uppercase). On failure it retries about 10 times over ~3 hours.

This plugin:

- Returns **`OK`** after the payment row is persisted (even if a host webhook throws — error is stored on `processError`)
- Returns **401** for bad signatures (no `OK`)
- Returns **500** only if persistence itself fails (so CopeCart retries)

## Collections

| Config key | Default slug | Role |
| --- | --- | --- |
| `payments` | `copecart-payments` | One row per IPN delivery; required `raw` JSON |

Slug and Admin labels are configurable via `collections.slugs` / `collections.labels`. REST create/update/delete are denied; the IPN endpoint writes with `overrideAccess`.

```ts
copecartPlugin({
  secret: process.env.COPECART_IPN_SECRET!,
  collections: {
    // defaults: slug `copecart-payments`, labels Payment / Payments
    // slugs: { payments: 'my-payments' },
    // labels: { payments: { singular: 'Payment', plural: 'Payments' } },
  },
})
```

## Scripts

```bash
bun install
bun run lint
bun test
bun run build
```

## License

MIT
