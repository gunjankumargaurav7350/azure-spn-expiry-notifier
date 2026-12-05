const assert = require('assert');
const fs = require('fs');
const { findExpiringCredentials } = require('../scripts/check-spn-expiry');

const apps = JSON.parse(fs.readFileSync('tests/sample-apps.json', 'utf8'));
const res = findExpiringCredentials(apps, 30, '2026-12-05T09:00:00Z');
assert.strictEqual(res.length, 1);
assert.strictEqual(res[0].appName, 'spn-terraform-prod');
assert.strictEqual(res[0].status, 'CRITICAL');
console.log('[PASS] SPN near-expiry detection tests passed.');
