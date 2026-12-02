export function requireCanonicalReport(reportBytes, evaluatedReport) {
  const canonical = Buffer.from(`${JSON.stringify(evaluatedReport, null, 2)}\n`, 'utf8');
  if (!canonical.equals(reportBytes)) throw new Error('Evaluation report does not match the verified source; rerun npm run eval at the source.');
}
