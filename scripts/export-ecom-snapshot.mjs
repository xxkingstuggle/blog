import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { lstatSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { parseArgs } from 'node:util';
import { pathToFileURL } from 'node:url';
import { requireCanonicalReport } from './ecom-report-integrity.mjs';

const { positionals: [source, commit, ...extra], values: { check } } = parseArgs({
  allowPositionals: true, options: { check: { type: 'boolean' } },
});
if (!source || !/^[0-9a-f]{40}$/.test(commit ?? '') || extra.length) {
  throw new Error('Usage: npm run export:ecom -- <ecom-source> <verified-commit-sha> [--check]');
}
const root = resolve(source);
const git = (...args) => execFileSync('git', args, { cwd: root, encoding: 'utf8' });
if (git('rev-parse', '--show-prefix').trim() || git('rev-parse', `${commit}^{commit}`).trim() !== commit) {
  throw new Error('Provide the source repository root and an exact commit SHA.');
}
const scope = ['src/core', 'src/data', 'src/types', 'src/cli'];
const tracked = git('ls-tree', '-rz', commit, '--', ...scope).split('\0').filter(Boolean);
if (!tracked.length || git('diff', '--cached', '--name-only', commit, '--', ...scope) || git('ls-files', '--others', '-z', '--', ...scope)) {
  throw new Error('Evaluation source contains staged differences or untracked files.');
}
for (const entry of tracked) {
  const [, expectedHash, path] = entry.match(/^100(?:644|755) blob ([0-9a-f]+)\t([^\n]+)$/) ?? [];
  if (!path || !lstatSync(resolve(root, path)).isFile() || git('hash-object', '--no-filters', '--', path).trim() !== expectedHash) {
    throw new Error(`Evaluation source does not match ${commit}: ${path ?? entry}`);
  }
}
const reportBytes = readFileSync(resolve(root, 'reports/latest-eval.json'));
const fromSource = (path) => import(pathToFileURL(resolve(root, path)).href);
const [{ evaluate }, { GOLDEN_CASES }, { GOVERNED_KNOWLEDGE_BASE }, { RAW_POLICY_DOCUMENT }] = await Promise.all([
  fromSource('src/core/evaluate.ts'), fromSource('src/data/goldenCases.ts'),
  fromSource('src/data/knowledgeBase.ts'), fromSource('src/data/rawPolicy.ts'),
]);
const report = evaluate(GOLDEN_CASES, RAW_POLICY_DOCUMENT, GOVERNED_KNOWLEDGE_BASE);
requireCanonicalReport(reportBytes, report);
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
const destination = new URL('../src/data/ecom-snapshot.json', import.meta.url);
const snapshotText = `${JSON.stringify(snapshot, null, 2)}\n`;
if (check) {
  if (readFileSync(destination, 'utf8') !== snapshotText) throw new Error('Snapshot does not match the verified export.');
} else {
  writeFileSync(destination, snapshotText);
}
console.log(`${check ? 'Verified' : 'Exported'} ${cases.length} cases from ${commit}`);
