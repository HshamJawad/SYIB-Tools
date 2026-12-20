/* Runs every browser/unit suite sequentially and prints a summary. Usage: node tests/run-all.js  (needs the http server on :8123) */
const { spawnSync } = require('child_process'); const path = require('path');
const SUITES = ['peopleproductivity-qa', 'peopleproductivity-qa-phase2', 'peopleproductivity-qa-phase3', 'peopleproductivity-qa-phase4', 'peopleproductivity-qa-phase5', 'peopleproductivity-qa-phase6', 'peopleproductivity-qa-phase7', 'peopleproductivity-qa-phase8', 'peopleproductivity-qa-learner-text', 'syb-qa-phase1', 'syb-qa-phase2', 'syb-qa-phase3', 'syb-qa-phase4', 'syb-qa-phase5', 'syb-qa-phase6', 'syb-qa-phase7', 'syb-qa-phase8', 'eyb-qa-phase1', 'eyb-qa-phase2', 'eyb-qa-phase3', 'eyb-qa-phase4', 'eyb-qa-phase5', 'eyb-qa-phase6', 'eyb-qa-phase7', 'font-scale-qa', 'recordkeeping-qa', 'recordkeeping-qa-phase2', 'recordkeeping-qa-phase3', 'recordkeeping-qa-phase4', 'recordkeeping-qa-phase5', 'recordkeeping-qa-phase6', 'recordkeeping-qa-phase7', 'recordkeeping-qa-phase8', 'help-qa',
  'planning-calc.test', 'planning-qa', 'planning-qa-phase2', 'planning-qa-phase3', 'planning-qa-phase4', 'planning-qa-phase5', 'planning-qa-phase6', 'gyb-qa', 'marketing-qa', 'marketing-qa-stage2', 'marketing-qa-stage3', 'marketing-qa-stage4', 'marketing-qa-final'];
let failed = 0; const rows = [];
for (const s of SUITES) {
  const r = spawnSync('node', [path.join(__dirname, s + '.js')], { encoding: 'utf8', timeout: 280000, env: process.env });
  const out = (r.stdout || '') + (r.stderr || ''); const fails = (out.match(/^FAIL/gm) || []).length; const m = out.match(/(\d+)\/(\d+) passed/);
  const ok = r.status === 0 && fails === 0; if (!ok) failed++;
  rows.push(`${ok ? 'PASS' : 'FAIL'}  ${s.padEnd(26)} ${m ? m[0] : 'exit ' + r.status}`); console.log(rows[rows.length - 1]);
}
console.log(`\n${SUITES.length - failed}/${SUITES.length} suites passed`); process.exit(failed ? 1 : 0);
