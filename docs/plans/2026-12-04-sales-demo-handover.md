# Sales demo handover — 4 December 2026

## Implemented locally

Both home demos retain the attention/support default and their existing layout. Sales now has five visible stages: enquiry → CRM record → owner → draft → human approval. Four selectable, fixed fictional scenarios cover a complete enquiry, missing email, an existing duplicate and a CRM provider rejecting a write before saving.

The result fields are withheld until playback finishes. Human approval remains pending, including in the normal scenario. Missing contact and provider rejection stop at the record stage; downstream actions remain unexecuted and the UI has a blocked terminal state. The provider case cannot display a completed write. Replay produces the same fixture; it is not a retry or a connection test. The duplicate fixture explicitly starts with an existing record and draft; it does not demonstrate database uniqueness or concurrency protection.

Data lives in `src/data/automation-demo-sales.ts`, reused by both locale catalogs. Both home scripts use scenario-specific step outcomes and stop playback at a blocked action. Existing consent, CTA context, keyboard operation, cancellation and reduced-motion behavior are retained. The final approval step is also shown as pending rather than completed in the static support example.

## Measurement boundary

The existing event contract is unchanged. Normal remains `demo_case=standard`; missing information, duplicate and provider failure use `demo_case=exception`. `demo_completed` means the visitor viewed the end of a simulation, including a blocked result. It never means CRM delivery, qualification, approval, a meeting or a sale. Per-exception analytics would need a separate explicit contract change; no free-text or fictional email is sent in analytics.

## Verification

`npm test -- tests/agency-home.test.ts tests/home-growth.test.ts tests/sales-demo.test.ts`: 50 tests passed. New tests exercise both languages, all four sales fixtures, stop behavior, replay, reduced motion, no premature result fields and absence of external fetch calls. Existing growth event, context, consent and cancellation tests pass. Coordinator owns full build and browser layout checks.

## Not demonstrated / connected-pilot prerequisites

This is a deterministic browser simulation: no persistence, live AI generation, CRM write, provider request, contact message, real retry or approval action. No client metrics are asserted. Permission failure, ambiguous timeout-after-write, concurrent duplicate submissions and invalid AI output remain connected-pilot tests, not proven capabilities.

Before an authorized pilot, agree the input channel, required contact fields, CRM permissions, stable submission identifier, owner and approval policy. Use an isolated test record and reconcile the provider's actual result after each write. On a timeout, look up the identifier before retrying; do not assume rejection or success. Exercise normal, missing data, duplicate/concurrency, permission rejection, timeout and invalid draft cases. Record expected vs observed CRM state, owner, draft state, operator decision and cleanup. Only then enable a scoped real workflow with an operator, stop switch and manual fallback. Record actual sample size and review/error time for any before/after comparison. No pilot or external mutation was performed for this implementation.
