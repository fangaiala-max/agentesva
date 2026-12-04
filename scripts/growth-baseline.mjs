import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

// Offline, redacted, reviewed ledger. Never fetches or writes CRM data.
export function summarizeLedger(input) {
  if (!input || input.complete !== true || !Array.isArray(input.records) || !/^\d{4}-\d{2}-\d{2}(?:T\d{2}:\d{2}:\d{2}(?:\.\d+)?Z)?$/.test(input.retrievedAt || '') || !Number.isFinite(Date.parse(input.retrievedAt)) || typeof input.scope !== 'string' || !input.scope.trim()) {
    throw new Error('Require complete=true, retrievedAt ISO date or UTC timestamp, scope and records array');
  }
  const ids = new Set();
  const counts = { records: 0, reviewedTests: 0, pendingTestReview: 0, reviewedNonTests: 0, missingFollowup: 0 };
  const verifiedStages = Object.create(null);
  for (const row of input.records) {
    if (!row || typeof row.id !== 'string' || !row.id || ids.has(row.id)) throw new Error('Missing or duplicate record id');
    ids.add(row.id);
    if (row.agency !== 'AgentesVA') throw new Error('Mixed agency ledger: export only AgentesVA');
    if (!['test', 'non_test', 'pending'].includes(row.review)) throw new Error('Each row requires explicit test/non_test/pending review');
    counts.records++;
    if (row.review === 'test') { counts.reviewedTests++; continue; }
    if (row.review === 'pending') { counts.pendingTestReview++; continue; }
    counts.reviewedNonTests++;
    if (![row.source, row.owner, row.nextAction].every(v => typeof v === 'string' && v.trim())) counts.missingFollowup++;
    if (typeof row.stage === 'string' && row.stage.trim() && typeof row.evidenceRef === 'string' && row.evidenceRef.trim()) {
      verifiedStages[row.stage] = (verifiedStages[row.stage] || 0) + 1;
    }
  }
  return {
    retrievedAt: input.retrievedAt, scope: input.scope, counts, verifiedStages,
    interpretation: 'Snapshot of reviewed CRM records, not website conversions or total business revenue. Stage evidence references are operator attestations, not independently verified by this script.',
    missingSources: ['GA4 authenticated export', 'GSC authenticated export', 'Meta Insights authenticated export', 'Conversations and billing reconciliation'],
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    if (!process.argv[2]) throw new Error('Usage: node scripts/growth-baseline.mjs /path/to/reviewed-ledger.json');
    console.log(JSON.stringify(summarizeLedger(JSON.parse(readFileSync(process.argv[2], 'utf8'))), null, 2));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
