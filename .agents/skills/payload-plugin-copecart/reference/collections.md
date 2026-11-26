# CopeCart payments collection

Default slug: `copecart-payments` (config key `payments`).

| Area | Notes |
| --- | --- |
| Identity | Idempotent upsert from IPN order / event fields |
| `raw` | Full verified IPN payload (JSON); required |
| Promoted fields | Common IPN params surfaced for Admin filters/lists |
| Access | Public REST mutate denied; IPN path uses `overrideAccess` |
| Labels | Configurable singular / plural Admin labels |

Override slugs/labels via `copecartPlugin({ collections: { slugs, labels } })`. Prefer extending with `fields: ({ defaultFields }) => …` when the host needs typed Admin additions — keep opaque product mapping out of this package.
