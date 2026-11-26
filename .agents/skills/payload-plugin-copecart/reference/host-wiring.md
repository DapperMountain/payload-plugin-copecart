# Host wiring checklist

1. Install `@dappermountain/payload-plugin-copecart` and add `copecartPlugin` to `plugins`.
2. Set `secret` from env (`COPECART_IPN_SECRET`) — same value as CopeCart IPN shared secret.
3. Point CopeCart IPN URL at `{serverURL}/api/copecart/webhooks`.
4. Decide `processTestPayments` (usually off in production).
5. Configure `webhooks` handlers (per `event_type` map or a single catch-all).
6. Map `product_id` (and related IPN fields) to host entitlements inside those handlers — product-agnostic plugin, host-owned enrollment.
7. Run host migrations after first install; confirm Admin **Payments** shows IPN rows.
8. GitHub install: consume built `dist/` (Bun GitHub deps skip consumer `prepare`). Import the package name (`@dappermountain/payload-plugin-copecart`, `./types`).

Trusted writes from IPN have no `req.user`. Host handlers that grant entitlements must use a system/trusted Local API path (`overrideAccess` / equivalent), not assume an authenticated buyer session.
