# Writing the Meteroid docs

The docs describe the product as it ships on `main` of `meteroid-oss/enterprise`. Readers are the people who
buy and run billing at B2B software, AI and infrastructure companies:

- **Finance** (CFO, VP Finance, RevOps): models pricing, sells deals, closes the books. Reads concepts and
  guides, rarely the API.
- **Engineering** (CTO, founding engineer): wires metering, entitlements and the API, and often configures
  the first plans.

Write for both: a concept in plain business language first, then the steps in the app, then the API.

## Kinds of page

| Kind | Purpose | Shape |
| --- | --- | --- |
| **Concept** | Explain the model and why it works that way | Intro, the model (tables, a worked example with numbers), consequences, related pages |
| **Feature** | Do something with one feature | Intro, when to use it, how it works, steps in the app, API, rules and limits, related pages |
| **Guide** | An end-to-end recipe for a business case | The case, the result (what the customer sees, the invoice), steps across features, variations |
| **Reference** | Fields, statuses, events, settings | Terse tables only |

Every page:

1. **Frontmatter**: `title`, `description` (one sentence, what the reader can do), optional `sidebarTitle`.
2. **First paragraph**: what it is for, in one or two sentences, in business terms. No "In this section".
3. **Availability** right after the intro when the feature is not core billing (see below).
4. Sections with `##` headings named for what the reader wants ("Change a plan", not "Plan change modal").
5. A **worked example with numbers** wherever money moves: what the invoice shows.
6. **Steps** in `<Steps>` when there are three or more; field tables for forms.
7. **API**: the v2 endpoint and a minimal request when it exists. Verify every path, field and enum in
   `modules/meteroid/crates/meteroid-rest/src/v2`. Never invent one; if unsure, leave the API out.
8. End with related pages (`<CardGroup cols={2}>` of 2–4 cards, or a short list).

## Style

- Short sentences, active voice, second person ("you"). The customer is "the customer", the user is "you".
- **Bold** exact UI labels, as the app writes them, sentence case: **New plan**, **Review & publish**.
- Navigation paths with `>`: **Catalog > Plans**, **Settings > Billing > Invoices**.
- Prefer a table to a list of more than four parallel items; prefer a list to a long paragraph.
- No marketing ("powerful", "seamless", "effortlessly"). No emoji. No "📌 Note:" — use `<Note>`, `<Tip>`,
  `<Warning>`, sparingly.
- One idea per callout; never stack callouts.
- Money: `$1,200.00` or `€1.200` consistent within a page; show the arithmetic.
- Code: `snake_case` fields and enum values in backticks.

## Screenshots

Never link an image directly. Put a placeholder where a screenshot helps the reader (a form with many
fields, a page they must find, a result to recognise) — at most one per section:

```mdx
import { Screenshot } from "/snippets/screenshot.jsx";

<Screenshot
  id="pricing/plans/create-plan"
  caption="Creating a plan"
  shows="Catalog > Plans > New plan: the Create a plan dialog, Paid selected, the name 'Growth' typed"
/>
```

- `id`: `<section>/<page>/<what>`, lowercase, hyphens, unique. The image goes to `images/screenshots/<id>.png`.
- `shows`: exactly what to capture (page, state, sample data), so anyone can take it.
- After capturing, run `python3 scripts/screenshots.py --ready`. `python3 scripts/screenshots.py` lists the
  ones still missing.
- Sample data in screenshots: the "Acme" customer family, plans "Starter", "Growth", "Scale", currency USD.

## Availability

Import once per page, after the intro:

```mdx
import { Availability } from "/snippets/availability.jsx";

<Availability product="CPQ" />
```

| Feature belongs to | Use |
| --- | --- |
| Core billing, and what base plans include (contract terms, minimum commitments, volume agreements, account hierarchy) | nothing |
| An Enterprise module every Cloud plan includes (offers, phases, rollouts, scoped credit, usage breakdown, usage costs, finance exports, portal self-service, event corrections) | `<Availability />` |
| A paid product | `<Availability product="Billing Plus" />` — products: **Finance**, **Revenue Intelligence**, **CPQ**, **Billing Plus**, **Retention**, **Portal** |
| An Enterprise-only feature (SSO, custom roles, audit and security logs, QA and staging tenants, Connect, Licensing, white-label) | `<Availability enterprise />`, and keep the page short: what it is, what it gives, key concepts, then "Talk to us". No step-by-step setup |

Plans and their contents are not published yet: never say which plan includes what.

Source of truth: `ee/modules/cloud/catalog/entitlements.toml` (`[features.*]`, `product`, `defaults`).
Never name Cloud tiers or prices.

Never document sandbox, free-tier or unlicensed behaviour: sandbox limits, free caps ("5 custom properties",
"100 corrections a month"), per-environment backdating windows, what a sandbox opens. A Sandbox tenant may be
mentioned as a place to test, nothing more. The self-hosting editions page is the only exception.

## Never document

Features whose catalog `visibility` is `unlisted` or `announced`, and anything still in beta. Do not mention
them, link to them, describe their settings, env vars, permissions, metrics or templates, or hint at them:

- Margin / unit economics (Unit economics settings, Margin column, Gross margin, Cost to serve, Payment fees,
  margin presets and templates)
- Pricing Lab
- SQL, data pipeline, warehouse sync (Snowflake, BigQuery, S3 exports), the "Run SQL" permission
- AI Monetization: gateway, LiteLLM, cost book, model costs; no AI-cost framing of rate cards
- Workflows (including "workflow triggers")
- Subscription migration workspace: import from another billing system, shadow billing, cutover
- Sandbox presets beyond the default sample data
- Revenue recognition (chart of accounts, journals, deferral bookings, ASC 606 wording)
- Feature requests, quote payment schedules, analytics forecast

Use "move" or "rollout", not "migration", for moving subscriptions to a new price.

## Sitemap

Link only to these paths (no `.mdx`, leading `/`).

| Group | Pages |
| --- | --- |
| Get started | `/home`, `/introduction/how-meteroid-works`, `/introduction/quickstart`, `/introduction/glossary` |
| Pricing | `/pricing/overview`, `/pricing/plans`, `/pricing/charges`, `/pricing/currencies-and-options`, `/pricing/phases`, `/pricing/offers-and-trials`, `/pricing/coupons`, `/pricing/add-ons`, `/pricing/rate-cards`, `/pricing/storefront` |
| Contracts | `/contracts/contract-terms`, `/contracts/minimum-commitments`, `/contracts/volume-agreements` |
| Metering | `/metering/overview`, `/metering/billable-metrics`, `/metering/sending-events`, `/metering/correcting-events`, `/metering/usage-insights` |
| Resources | `/resources/overview`, `/resources/usage-attribution` |
| Entitlements | `/entitlements/overview`, `/entitlements/features`, `/entitlements/granting-access`, `/entitlements/checking-access` |
| Customers | `/customers/managing-customers`, `/customers/account-hierarchy` |
| Quotes | `/quotes/introduction`, `/quotes/create-and-manage-quotes`, `/quotes/signatures`, `/quotes/cpq` |
| Subscriptions | `/subscriptions/what-is-a-subscription`, `/subscriptions/creating-a-subscription`, `/subscriptions/managing-a-subscription`, `/subscriptions/changing-a-subscription`, `/subscriptions/cancelling-a-subscription`, `/subscriptions/renewals`, `/subscriptions/rollouts`, `/subscriptions/check-out` |
| Customer portal | `/portal/overview`, `/portal/policies`, `/portal/embedding` |
| Invoices | `/invoices/managing-invoices`, `/invoices/annexes`, `/invoices/consolidation`, `/credit-notes/create-and-manage-credit-notes` |
| Credit | `/credits/overview`, `/credits/wallets-and-grants`, `/credits/credit-packs`, `/credits/credit-units`, `/credits/top-ups`, `/credits/promotional-credit`, `/credits/spend-limits`, `/credits/customer-portal` |
| Retention | `/retention/payment-recovery`, `/retention/cancel-flow` |
| Intelligence | `/analytics/overview`, `/analytics/reports`, `/analytics/dashboards`, `/analytics/signals`, `/analytics/activation`, `/analytics/segments` |
| Finance | `/finance/exports`, `/finance/taxes`, `/finance/targets`, `/finance/datev` |
| Settings | `/settings/business-details`, `/settings/branding`, `/settings/invoices-settings`, `/settings/payment-methods`, `/settings/customer-emails`, `/settings/notifications`, `/settings/custom-properties`, `/settings/tenants`, `/settings/members-and-roles`, `/settings/two-factor-authentication`, `/settings/single-sign-on`, `/settings/audit-log`, `/settings/batch-jobs` |
| Platform | `/connect/express`, `/connect/oauth`, `/platform/licensing`, `/platform/white-label` |
| Developers | `/developers/api`, `/developers/webhooks` |
| Integrations | `/integrations/general-information`, `/integrations/stripe`, `/integrations/gocardless`, `/integrations/mollie`, `/integrations/stancer`, `/integrations/test-gateway`, `/integrations/hubspot`, `/integrations/pennylane` |
| Migration | `/migration/stripe-migration-guide` |
| Self-hosting | `/self-hosting/overview`, `/self-hosting/editions`, `/self-hosting/docker-compose`, `/self-hosting/kubernetes`, `/self-hosting/configuration`, `/self-hosting/upgrading-to-2-0`, `/self-hosting/telemetry` |
| Guides | `/guides/bill-several-workspaces`, `/guides/annual-commitment-with-overage`, `/guides/startup-ramp`, `/guides/prepaid-usage-credit`, `/guides/gate-features-and-limits`, `/guides/raise-prices`, `/guides/go-live` |
