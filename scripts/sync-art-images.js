#!/usr/bin/env node
const { inventory, legacyExports, printReport, runCli } = require('./lib/art-media-report.cjs');

if (require.main === module) {
  const report = runCli('traditionalArt');
  if (report) module.exports = legacyExports(report);
} else {
  const report = inventory({ scope: 'traditionalArt' });
  printReport(report);
  module.exports = legacyExports(report);
}
