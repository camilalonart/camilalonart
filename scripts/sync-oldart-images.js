#!/usr/bin/env node
const { inventory, legacyExports, printReport, runCli } = require('./lib/art-media-report.cjs');

if (require.main === module) {
  const report = runCli('oldArt');
  if (report) module.exports = legacyExports(report, true);
} else {
  const report = inventory({ scope: 'oldArt' });
  printReport(report, true);
  module.exports = legacyExports(report, true);
}
