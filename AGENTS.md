# Agents — `@dappermountain/payload-plugin-copecart`

Payload 4 plugin for **CopeCart IPN** (Instant Payment Notifications). No CopeCart REST API.

## Layout

```text
src/
  plugin.ts                 # copecartPlugin()
  collections/Payments/     # copecart-payments (configurable slug + labels)
  endpoints/webhooks.ts     # POST /api/copecart/webhooks
  services/ipn/             # verify, normalize, ingest, catalog
```

## Host wiring

```ts
import { copecartPlugin } from '@dappermountain/payload-plugin-copecart'

copecartPlugin({
  secret: process.env.COPECART_IPN_SECRET!,
  webhooks: {
    'payment.made': async ({ req, ipn, payment }) => {
      /* enrollUser … */
    },
  },
})
```

## Commands

- `bun install`
- `bun run lint` / `bun test` / `bun run build`
- `bun run agents:sync`
