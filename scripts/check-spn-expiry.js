#!/usr/bin/env node
const fs = require('fs');

function findExpiringCredentials(apps, thresholdDays = 30, nowIso = new Date().toISOString()) {
  const nowMs = new Date(nowIso).getTime();
  const findings = [];
  for (const app of apps) {
    for (const cred of (app.passwordCredentials || [])) {
      const daysLeft = Math.ceil((new Date(cred.endDateTime).getTime() - nowMs) / 86400000);
      if (daysLeft <= thresholdDays) {
        findings.push({
          appName: app.displayName,
          appId: app.appId,
          secretHint: cred.displayName || 'unnamed-secret',
          endDateTime: cred.endDateTime,
          daysLeft,
          status: daysLeft <= 0 ? 'EXPIRED' : daysLeft <= 7 ? 'CRITICAL' : 'WARNING'
        });
      }
    }
  }
  return findings;
}

if (require.main === module) {
  const file = process.argv[2] || 'tests/sample-apps.json';
  const nowArg = process.argv[3] || '2026-12-05T09:00:00Z';
  const apps = JSON.parse(fs.readFileSync(file, 'utf8'));
  console.log(JSON.stringify(findExpiringCredentials(apps, 30, nowArg), null, 2));
}

module.exports = { findExpiringCredentials };
