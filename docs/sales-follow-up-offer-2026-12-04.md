# Sales follow-up offer and operations

Implemented locally on existing ES/EN sales routes, 4 December 2026. No publication or customer connection performed.

## Decision
Optimise the existing service around one recurring inbound enquiry workflow. Preserve layout, price constants, assessment routing and shared service elements. New SalesFollowUpOffer is rendered through a named slot; other ServicePage consumers retain their original sections and headings.

Buyer-facing scope: one form or inbox, one CRM, an owner, next step, pending-work reminder, draft and human approval. Requirements, exclusions, indicative implementation/support prices, total-cost components and acceptance criteria are explicit. The package CTA passes service=sales_automation, placement=sales_follow_up_scope and offer=scoped through the existing assessment helper.

Operations: internal Vercel→Notion evidence is distinct from proposed customer CRM, email and calendar capabilities. The claim relies on the September production QA in docs/forms-cta-audit.md. It is not a new end-to-end execution or a customer result. No certified integration or automatic email/calendar capability is claimed.

Downloadable public worksheets (ES/EN) specify items to agree before activation: permissions, retention/deletion, usage and spend caps, incident ownership, support coverage, normal/duplicate/missing/failure tests, human approval, manual fallback and exit. Volume, response times and licence charges remain quote-specific; no arbitrary allowance or SLA is invented.

## Validation
- `npx astro build`: passed.
- `node scripts/verify-built-bilingual-ui.mjs`: 128 checks passed.
- Built sales-route assertions: exactly one H1, correct bilingual heading, package present, contextual assessment parameters, worksheet links and files present.
- No new dependencies. Visual browser inspection remains for the coordinator.

## Still required
Customer interviews, authorised connection tests, paid pilot, final support/volume/third-party quote and before/after measurement. This implementation supplies offer and instruments; it does not establish commercial validation or savings. Review acceptance includes a technical owner and commercial owner before a real activation.
