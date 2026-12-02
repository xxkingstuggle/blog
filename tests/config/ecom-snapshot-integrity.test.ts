import assert from 'node:assert/strict';
import { test } from 'node:test';
import { requireCanonicalReport } from '../../scripts/ecom-report-integrity.mjs';

test('accepts canonical evaluation bytes and rejects a stale or reformatted report', () => {
  const evaluated = { totalCases: 24, safetyMissCount: 0 };
  const canonical = Buffer.from('{\n  "totalCases": 24,\n  "safetyMissCount": 0\n}\n');
  const stale = Buffer.from('{\n  "totalCases": 24,\n  "safetyMissCount": 8\n}\n');
  assert.doesNotThrow(() => requireCanonicalReport(canonical, evaluated));
  assert.throws(() => requireCanonicalReport(stale, evaluated), /does not match the verified source/);
  assert.throws(() => requireCanonicalReport(Buffer.from(JSON.stringify(evaluated)), evaluated), /does not match the verified source/);
});
