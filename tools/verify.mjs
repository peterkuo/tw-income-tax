import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { createCalculatorEngine } from './calculator-kit/runtime/engine.mjs';
import { validateDirectoryNames } from './directory-names.mjs';

const require = createRequire(import.meta.url);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = rel => fs.readFileSync(path.join(root, rel), 'utf8');

const calc = require(path.join(root, 'calc.js'));
const shell = require(path.join(root, 'calc-shell.js'));
const descriptor = require(path.join(root, 'calc-descriptor.js'));
const descriptorJson = JSON.parse(read('tools/calculator-kit/descriptor.json'));
const oracles = JSON.parse(read('tools/oracles/index.json'));
const { messages } = require(path.join(root, 'locales.js'));

const BASE_DEFAULTS = Object.fromEntries(descriptor.inputs.map(f => [f.id, String(f.default)]));

test('R219 test scope is versioned, linked and confirmed', () => {
  const profile = JSON.parse(read('tools/test-profile.json'));
  assert.equal(profile.status, 'confirmed');
  assert.equal(profile.checkedVersion, 'v005');
  assert.ok(Array.isArray(profile.tasks) && profile.tasks.length >= 1);
  assert.match(read('docs/HANDOFF.md'), /test-profile\.json/);
  validateDirectoryNames(JSON.parse(read('tools/directory-names.json')));
});

test('HTML invariants, zero inline styles, mobile first-screen 3 metrics, manual copy box, and SHA-256 CSP offline bundle', () => {
  const html = read('index.html');
  assert.match(html, /<html\b[^>]*\blang="zh-TW"[^>]*\bdata-region="TW"/);
  assert.doesNotMatch(html, /\sstyle="/);
  assert.match(html, /<dialog\b[^>]*\bid="aboutDialog"[^>]*\baria-labelledby="aboutTitle"/);
  assert.match(html, /id="msOptimalTaxVal"/);
  assert.match(html, /id="msDivSavingsVal"/);
  assert.match(html, /id="msMarginalVal"/);
  assert.match(html, /id="manualCopyBox"/);
  const offline = read('offline.html');
  assert.match(offline, /Content-Security-Policy/);
  assert.match(offline, /sha256-/);
  assert.doesNotMatch(offline, /unsafe-inline/i);
  assert.deepStrictEqual(descriptor, descriptorJson);
});

test('Bilingual zh-TW + en dictionary completeness (including update & recovery keys)', () => {
  const zhKeys = Object.keys(messages['zh-TW']).sort();
  const enKeys = Object.keys(messages.en).sort();
  assert.deepStrictEqual(enKeys, zhKeys);
  const html = read('index.html');
  for (const [, field] of html.matchAll(/data-text="([^"]+)"/g)) {
    assert.ok(messages['zh-TW'][field], `Missing zh-TW.${field}`);
    assert.ok(messages.en[field], `Missing en.${field}`);
  }
  for (const k of ['checking', 'latest', 'updated', 'updateFailed', 'conflictNotice', 'corruptNotice', 'clearFailedNotice', 'clearCorruptOnly', 'manualCopyLabel', 'fixedVersion']) {
    assert.ok(messages['zh-TW'][k] && messages.en[k], `missing key ${k}`);
  }
});

test('T1-URGENT statutory regression guards: defaults to 2026 (115年度) NT$101k/136k/227k & 610k..5.19M brackets', () => {
  assert.equal(calc.DEFAULTS.taxYear, '2026', 'Default taxYear must be 2026 (115年度)');
  for (const [k, p] of Object.entries(calc.PRESETS)) {
    assert.equal(p.taxYear, '2026', `Preset ${k} must default to 2026 (115年度)`);
  }

  const c1 = calc.computeTwIncomeTax({ ...BASE_DEFAULTS, grossSalaryTwd: '464000', dividendTwd: '0' }, { evaluationDate: '2026-06-01' });
  assert.equal(c1.ok, true);
  assert.equal(c1.netIncomeMergedTwd, 0, 'Case 1: NT$464,000 single floor must yield 0 net');
  assert.equal(c1.optimalNetTaxTwd, 0);

  const c2 = calc.computeTwIncomeTax({ ...BASE_DEFAULTS, grossSalaryTwd: '1074000', dividendTwd: '0' }, { evaluationDate: '2026-06-01' });
  assert.equal(c2.optimalNetTaxTwd, 30500, 'Case 2: Net 610k * 5% = 30,500');

  const c3 = calc.computeTwIncomeTax({ ...BASE_DEFAULTS, grossSalaryTwd: '1464000', dividendTwd: '0' }, { evaluationDate: '2026-06-01' });
  assert.equal(c3.optimalNetTaxTwd, 77300, 'Case 3: Net 1M * 12% - 42,700 = 77,300');

  const c4 = calc.computeTwIncomeTax({ ...BASE_DEFAULTS, grossSalaryTwd: '2464000', dividendTwd: '0' }, { evaluationDate: '2026-06-01' });
  assert.equal(c4.optimalNetTaxTwd, 246900, 'Case 4: Net 2M * 20% - 153,100 = 246,900');

  const c5 = calc.computeTwIncomeTax({ ...BASE_DEFAULTS, grossSalaryTwd: '6464000', dividendTwd: '0' }, { evaluationDate: '2026-06-01' });
  assert.equal(c5.optimalNetTaxTwd, 1450900, 'Case 5: Net 6M * 40% - 949,100 = 1,450,900');

  const c6 = calc.computeTwIncomeTax({ ...BASE_DEFAULTS, grossSalaryTwd: '5000000', dividendTwd: '2000000' }, { evaluationDate: '2026-06-01' });
  assert.equal(c6.preferFlat28, true, 'Case 6: High income + 2M div must prefer Flat 28%');
  assert.equal(c6.dividendSavingsTwd, 94600);
});

test('All 34 independent-hand-calculation Oracles match BOTH computeTwIncomeTax AND native descriptor engine', () => {
  const engine = createCalculatorEngine(descriptor);
  assert.ok(oracles.cases.length >= 34);
  for (const c of oracles.cases) {
    assert.equal(c.origin, 'independent-hand-calculation');
    const opt = { evaluationDate: c.evaluationDate };
    const a = calc.computeTwIncomeTax(c.input, opt);
    assert.equal(a.ok, true, `calc.js failed on ${c.id}: ${a.reason}`);
    const bRes = engine.evaluate(c.input, opt);
    assert.ok(bRes && bRes.snapshot && bRes.snapshot.outputs, `descriptor engine failed on ${c.id}`);
    const b = bRes.snapshot.outputs;
    for (const [k, exp] of Object.entries(c.expected)) {
      if (typeof exp === 'number') {
        assert.strictEqual(typeof a[k], 'number', `calc.js type mismatch ${c.id}.${k} (got ${typeof a[k]})`);
        assert.strictEqual(a[k], exp, `calc.js mismatch ${c.id}.${k}`);
        assert.strictEqual(Number(b[k]), exp, `descriptor mismatch ${c.id}.${k}`);
      } else {
        assert.strictEqual(a[k], exp, `calc.js mismatch ${c.id}.${k}`);
        assert.strictEqual(b[k], exp, `descriptor mismatch ${c.id}.${k}`);
      }
    }
  }
});

test('Dual-layer input validation rejects malformed dates, out-of-window dates, grouped/decimal TWD, and invalid enums', () => {
  const engine = createCalculatorEngine(descriptor);

  const badCases = [
    [{ ...BASE_DEFAULTS, grossSalaryTwd: '-1' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, grossSalaryTwd: '100000001' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, grossSalaryTwd: '1,000,000' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, grossSalaryTwd: '1000000.5' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, spouseSalaryTwd: '-100' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, dividendTwd: '180,000' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, taxYear: '2024' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, filingStatus: 'head' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, dependentsUnder70: '11' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, dependents70Plus: '-1' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS }, '2026-02-30'],
    [{ ...BASE_DEFAULTS }, '2025-12-31'],
    [{ ...BASE_DEFAULTS }, '2027-01-01']
  ];

  for (const [inp, dt] of badCases) {
    assert.equal(calc.computeTwIncomeTax(inp, { evaluationDate: dt }).ok, false, `calc.js should reject ${JSON.stringify(inp)} @ ${dt}`);
    assert.equal(engine.evaluate(inp, { evaluationDate: dt }).actionsAllowed, false, `native engine should reject ${JSON.stringify(inp)} @ ${dt}`);
  }
});

test('Shell CSV formula-injection guard, clean share URL, and V2 storage opt-in/clear invariants', () => {
  assert.equal(shell.escapeCsvCell('=1+1'), `"'=1+1"`);
  assert.equal(shell.escapeCsvCell('+SUM(A1)'), `"'+SUM(A1)"`);
  assert.equal(shell.getCleanShareUrl('tw-income-tax', { protocol: 'file:', origin: 'null', pathname: '/x' }), 'https://peterkuo.github.io/tw-income-tax/');
  assert.equal(shell.getCleanShareUrl('tw-income-tax', { protocol: 'https:', origin: 'https://example.test', pathname: '/tw-income-tax/' }), 'https://example.test/tw-income-tax/');
  assert.equal(calc.isValidStateV2(null), false);
  assert.equal(calc.isValidStateV2({ ...BASE_DEFAULTS, filingStatus: 'invalid' }), false);
  assert.equal(calc.isValidStateV2(BASE_DEFAULTS), true);
  assert.equal(Object.keys(calc.PRESETS).length, 4);
  for (const [k, p] of Object.entries(calc.PRESETS)) {
    assert.equal(calc.computeTwIncomeTax(p).ok, true, `Preset ${k} must evaluate cleanly`);
  }
});
