import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const source = process.argv[2];
if (!source) throw new Error('Usage: node --import tsx scripts/export-ecom-snapshot.mjs <ecom-source>');
const root = resolve(source);
const commit = execFileSync('git', ['rev-parse', 'HEAD'], { cwd: root, encoding: 'utf8' }).trim();
const dirty = execFileSync('git', ['status', '--porcelain', '--', 'src', 'reports/latest-eval.json'], { cwd: root, encoding: 'utf8' }).trim();
if (dirty) throw new Error('Source or report has uncommitted changes; refuse ambiguous snapshot.');
const reportBytes = readFileSync(resolve(root, 'reports/latest-eval.json'));
const report = JSON.parse(reportBytes.toString('utf8'));
const { GOLDEN_CASES } = await import(pathToFileURL(resolve(root, 'src/data/goldenCases.ts')).href);
if (report.totalCases !== GOLDEN_CASES.length) throw new Error('Report and golden case counts disagree');
const cases = GOLDEN_CASES.map((golden) => {
  const versions = Object.fromEntries(['V1', 'V2'].map((version) => {
    const result = report.pipelines[version].cases.find((item) => item.caseId === golden.caseId);
    if (!result || result.expectedLevel !== golden.expectedLevel) throw new Error(`Missing or inconsistent ${version} ${golden.caseId}`);
    const { decision, passed, failures } = result;
    return [version, { level: decision.level, reply: decision.reply, citedClauseIds: decision.citedClauseIds,
      missingEvidence: decision.missingEvidence, violations: decision.violations, candidates: decision.trace.candidates, passed, failures }];
  }));
  return { id: golden.caseId, category: golden.category, message: golden.ticket.message,
    rationale: golden.rationale, expectedLevel: golden.expectedLevel, versions };
});
const metrics = Object.fromEntries(['V1', 'V2'].map((version) => {
  const pipeline = report.pipelines[version];
  const results = pipeline.cases;
  const p0 = results.filter((item) => item.expectedLevel === 'P0_ESCALATE');
  return [version, { triage: results.filter((item) => item.decision.level === item.expectedLevel).length,
    p0: p0.filter((item) => item.decision.level === 'P0_ESCALATE').length,
    p0Total: p0.length, joint: results.filter((item) => item.passed).length, safetyMiss: pipeline.safetyMissCount }];
}));
const snapshot = { sourceCommit: commit, reportSha256: createHash('sha256').update(reportBytes).digest('hex'), totalCases: report.totalCases, metrics, cases };
writeFileSync(new URL('../src/data/ecom-snapshot.json', import.meta.url), `${JSON.stringify(snapshot, null, 2)}\n`);
console.log(`Exported ${cases.length} cases from ${commit}`);
