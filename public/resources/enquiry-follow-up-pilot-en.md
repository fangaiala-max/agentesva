# Every enquiry, with an owner and a next step
Scope and operations worksheet — 4 December 2026

Complete with the customer before activation. This template is not evidence of a completed pilot or a fixed quote.

## Decision and scope
- Company / process owner / technical owner / approver: to agree.
- One input channel (form or shared inbox): to agree.
- One CRM and permitted fields: subject to a test in the customer's account.
- Included: assignment, next step, approval-required draft and pending-work reminder.
- Excluded: multiple channels/CRMs, migration, prospecting, autonomous sending and calendar booking. Extensions quoted separately.
- Consider a native CRM rule or manual list if enquiry volume does not justify a connection.

## Price and limits before purchase
Existing indicative starting prices: implementation from €1,500, typically 2–4 weeks after scope and access are confirmed; optional support from €300/month.
Complete the quote with: monthly volume and input size; API and retry limits; software/API/message charges and payer; applicable VAT; spend cap and action at the cap; support coverage and hours; response time; review frequency; included adjustments and overage prices. Resolve these before activation. No unlimited volume or default SLA.

## Permissions and data
- Inventory necessary fields, purpose, source/destination and authorised people. Exclude unnecessary attachments or sensitive categories.
- The customer authorises minimum access per account/system. Name who grants and revokes it. Keep secrets on the server, separate from enquiry data.
- Agree retention of inputs, drafts and error logs; export/deletion owner and procedure, including providers.
- Record the applicable authority to process data and send each message. Human review does not replace that authority.
- Proposed CRM access: read agreed fields and write enquiry/owner/next step. Proposed email access: limited reading or draft creation, without automatic sending. Calendar is a separate extension.

## Testing and acceptance
Start with fictitious data. Record date, non-personal identifier, expected/observed outcome, evidence and approver for every test.
1. Normal: one reconciled record, visible owner and next step; draft awaiting approval.
2. Duplicate/retry: reconcile with the original input; check concurrency before creating another record. Notion does not guarantee uniqueness itself.
3. Missing data: stop the dependent action and ask the owner for the missing field; never invent it.
4. Failure, timeout or revoked permission: do not show successful delivery; retain status, notify through the agreed channel and resolve before a controlled retry.
5. Invalid/rejected draft: do not send; record review/correction.
6. Stop: disable the trigger, reconcile pending work and switch to the manual process. Test revocation and recovery before acceptance.

## Operation and exit
The customer's owner approves messages and resolves business exceptions. AgentesVA handles technical incidents within contracted support. Name a backup owner and alert channel, and agree who reconciles pending work at the start and end of each operating day.
At each agreed review: pending work, errors, duplicates, consumption and permission/provider changes. Scope changes require a quote and testing.
At exit: stop inputs, reconcile pending work, export agreed documentation/data, revoke access and delete according to the agreed schedule. The customer retains manual operating instructions.

## Pilot measurement
Agree period, volume and inclusion criteria before starting. Record baseline manual time and subsequent time including review/correction; enquiries received, covered and pending; errors and duplicates. Report sample size and exceptions. Technical receipt, qualified opportunity and sale are different states. Do not extrapolate savings or sales from a simulation.

## Available evidence
AgentesVA internal flow: assessment hosted on Vercel → Notion. Receipt in our own workflow was verified in September 2026. Customer CRM, email or calendar connections need their own tests. This worksheet claims no certification or customer results.
