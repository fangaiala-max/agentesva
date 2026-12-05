import { expect, it } from 'vitest';
import { summarizeLedger } from '../scripts/growth-baseline.mjs';
const base = { complete: true, retrievedAt: '2026-12-04T12:00:00Z', scope: 'AgentesVA complete CRM snapshot' };
it('separates reviewed tests, unresolved records, and evidence-backed stages', () => {
  const result = summarizeLedger({ ...base, records: [
    { id: '1', agency: 'AgentesVA', review: 'test', stage: 'Won', evidenceRef: 'qa' },
    { id: '2', agency: 'AgentesVA', review: 'pending', stage: 'Won' },
    { id: '3', agency: 'AgentesVA', review: 'non_test', stage: 'Won' },
    { id: '4', agency: 'AgentesVA', review: 'non_test', stage: 'Proposal', evidenceRef: 'internal-reference', source: 'referral', owner: 'operator', nextAction: 'follow up' },
  ] });
  expect(result.counts).toEqual({ records: 4, reviewedTests: 1, pendingTestReview: 1, reviewedNonTests: 2, missingFollowup: 1 });
  expect(result.verifiedStages).toEqual({ Proposal: 1 });
  expect(JSON.stringify(result)).not.toContain('internal-reference');
});
it('rejects incomplete exports, duplicate identities and mixed agency scopes', () => {
  expect(() => summarizeLedger({ ...base, complete: false, records: [] })).toThrow();
  expect(() => summarizeLedger({ ...base, records: [{ id: '1', agency: 'Citable', review: 'non_test' }] })).toThrow();
  const row = { id: '1', agency: 'AgentesVA', review: 'test' };
  expect(() => summarizeLedger({ ...base, records: [row, row] })).toThrow();
});
