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

## Config

```ts
import { buildConfig } from 'payload'
import { copecartPlugin } from '@dappermountain/payload-plugin-copecart'

export default buildConfig({
  plugins: [
    copecartPlugin({
      secret: process.env.COPECART_IPN_SECRET!,
      processTestPayments: process.env.NODE_ENV !== 'production',
      collections: {
        // defaults: slug `copecart-payments`, labels Payment / Payments
        // slugs: { payments: 'my-payments' },
        // labels: { payments: { singular: 'Payment', plural: 'Payments' } },
      },
      webhooks: {
        'payment.made': async ({ req, ipn, payment }) => {
          // Host: map product_id → entitlement (e.g. enrollUser PURCHASE)
        },
        'payment.refunded': async ({ req, ipn, payment }) => {},
        'payment.charged_back': async ({ req, ipn, payment }) => {},
        'payment.recurring.cancelled': async ({ req, ipn, payment }) => {},
      },
      // Or: webhooks: async ({ req, ipn, payment }) => { switch (ipn.event_type) { … } }
    }),
  ],
})
```

### CopeCart dashboard

| Setting | Value |
| --- | --- |
| IPN URL | `{serverURL}/api/copecart/webhooks` |
| Shared secret | Same value as `secret` / `COPECART_IPN_SECRET` |

### Response & retries

CopeCart treats the call as successful only when the response body is exactly **`OK`** (uppercase). On failure it retries about 10 times over ~3 hours.

This plugin:

- Returns **`OK`** after the payment row is persisted (even if a host webhook throws — error is stored on `processError`)
- Returns **401** for bad signatures (no `OK`)
- Returns **500** only if persistence itself fails (so CopeCart retries)

### Collections

| Config key | Default slug | Role |
| --- | --- | --- |
| `payments` | `copecart-payments` | One row per IPN delivery; required `raw` JSON |

Slug and Admin labels are configurable. REST create/update/delete are denied; the IPN endpoint writes with `overrideAccess`.

## Scripts

```bash
bun install
bun run lint
bun test
bun run build
```

## License

MIT
