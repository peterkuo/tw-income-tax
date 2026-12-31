'use strict';

const el = id => document.getElementById(id);
const langStorageKey = 'tw-income-tax.language';
const stateStorageKey = 'tw-income-tax.state.v1';
const STATE_SCHEMA_VERSION = 1;

const language = el('language');
const dialog = document.querySelector('dialog');
const toast = el('toast');
const toastText = el('toastText');
const undoBtn = el('undoBtn');

let toastTimer = 0;
let undoSnapshot = null;
let presetIndex = 0;
let currentLang = 'en';

function showFatalError() {
  const banner = el('fatalBanner');
  if (banner) banner.hidden = false;
}

window.addEventListener('error', showFatalError);
window.addEventListener('unhandledrejection', showFatalError);

el('errorResetBtn').onclick = () => {
  try {
    localStorage.removeItem(stateStorageKey);
  } catch {}
  const banner = el('fatalBanner');
  if (banner) banner.hidden = true;
  state = defaultTaxState();
  syncInputsFromState();
  renderResults();
};

function showToast(message, options = {}) {
  const durationMs = options.durationMs ?? 1900;
  const allowUndo = Boolean(options.allowUndo);
  if (!toast || !toastText) return;
  clearTimeout(toastTimer);
  toastText.textContent = String(message ?? '');
  if (undoBtn) undoBtn.hidden = !allowUndo;
  if (typeof toast.showPopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    try { toast.showPopover(); } catch {}
  }
  toast.classList.add('show');
  toastTimer = setTimeout(hideToast, durationMs);
}

function hideToast() {
  clearTimeout(toastTimer);
  if (!toast) return;
  toast.classList.remove('show');
  if (typeof toast.hidePopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
  }
  if (undoBtn) undoBtn.hidden = true;
}

let choice = matchLanguage(new URLSearchParams(location.search).get('lang'));
try { choice ||= matchLanguage(localStorage.getItem(langStorageKey)); } catch {}

el('version').textContent = RELEASE + ' · Beta by TaiOne';
const activeVerEl = el('activeVersion');
if (activeVerEl) activeVerEl.textContent = RELEASE + ' · Beta';

language.add(new Option('', 'auto'));
for (const [code, text] of Object.entries(messages)) language.add(new Option(text.name, code));

function renderBoldText(targetEl, text) {
  if (!targetEl) return;
  targetEl.textContent = '';
  const parts = String(text ?? '').split(/(\*\*[^*]+\*\*)/g);
  for (const part of parts) {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      const strong = document.createElement('strong');
      strong.textContent = part.slice(2, -2);
      targetEl.appendChild(strong);
    } else {
      targetEl.appendChild(document.createTextNode(part));
    }
  }
}

const HASH_KEYS = {
  y: 'year',
  s: 'filingStatus',
  s1: 'salary1',
  s2: 'salary2',
  dv: 'dividend',
  in: 'interest',
  ot: 'otherIncome',
  es: 'elderlySelfSpouse',
  du: 'dependentsUnder70',
  do: 'dependents70Plus',
  ds: 'disabilityCount',
  lt: 'longTermCareCount',
  ps: 'preschoolCount',
  tu: 'tuitionCount',
  rn: 'rentExpense',
  it: 'itemizedDeduction'
};

function loadStateFromHash() {
  if (!location.hash || location.hash.length < 2) return null;
  try {
    const params = new URLSearchParams(location.hash.slice(1));
    const partial = {};
    let hit = false;
    for (const [shortKey, stateKey] of Object.entries(HASH_KEYS)) {
      if (!params.has(shortKey)) continue;
      hit = true;
      const val = params.get(shortKey);
      if (stateKey === 'year' || stateKey === 'filingStatus') partial[stateKey] = val;
      else partial[stateKey] = Number(val);
    }
    return hit ? sanitizeTaxState(partial) : null;
  } catch {
    return null;
  }
}

function loadStateFromStorage() {
  try {
    const raw = localStorage.getItem(stateStorageKey);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return null;
    const payload = parsed.data && typeof parsed.data === 'object' ? parsed.data : parsed;
    return sanitizeTaxState(payload);
  } catch {
    return null;
  }
}

function saveState(next) {
  try {
    localStorage.setItem(stateStorageKey, JSON.stringify({
      schemaVersion: STATE_SCHEMA_VERSION,
      data: next
    }));
  } catch {}
}

let state = loadStateFromHash() || loadStateFromStorage() || defaultTaxState();

const CURRENCY_FIELDS = [
  'salary1', 'salary2', 'dividend', 'interest', 'otherIncome', 'rentExpense', 'itemizedDeduction'
];
const ITEMIZED_PARTS = [
  'itemDonations', 'itemInsurance', 'itemMedical', 'itemDisaster', 'itemMortgage'
];

function formatInt(n) {
  return Math.round(Number(n) || 0).toLocaleString('en-US');
}

function formatNTD(n) {
  return 'NT$ ' + formatInt(Math.abs(n));
}

const invalidAmounts = new Map();

function parseNumericInput(raw) {
  const text = String(raw ?? '');
  if (!/^(?:[0-9]+|[0-9]{1,3}(?:,[0-9]{3})+)$/.test(text)) return null;
  const amount = Number(text.replaceAll(',', ''));
  return amount <= 999999999 ? amount : null;
}

function checkAmount(id, value) {
  const n = parseNumericInput(value);
  if (n === null) invalidAmounts.set(id, value);
  else invalidAmounts.delete(id);
  return n;
}

function amountBlocked() {
  return CURRENCY_FIELDS.some(id => invalidAmounts.has(id) &&
    (id !== 'salary2' || state.filingStatus === 'married'));
}

function renderAmountErrors(t) {
  for (const id of [...CURRENCY_FIELDS, ...ITEMIZED_PARTS]) {
    const input = el(id);
    let hint = el(id + 'Error');
    if (!invalidAmounts.has(id)) {
      hint?.remove();
      input.removeAttribute('aria-invalid');
      input.removeAttribute('aria-describedby');
      continue;
    }
    if (!hint) {
      hint = document.createElement('small');
      hint.id = id + 'Error';
      hint.className = 'amount-error';
      hint.setAttribute('role', 'alert');
      input.closest('label').append(hint);
    }
    hint.textContent = t.amountError;
    input.setAttribute('aria-invalid', 'true');
    input.setAttribute('aria-describedby', hint.id);
  }
  const sum = ITEMIZED_PARTS.reduce((n, id) => n + (parseNumericInput(el(id).value) ?? 0), 0);
  el('sumError').hidden = sum <= 999999999;
  el('applyItemizedSumBtn').disabled = sum > 999999999 || ITEMIZED_PARTS.some(id => invalidAmounts.has(id));
  const blocked = amountBlocked();
  el('shareBtn').disabled = el('copySummaryBtn').disabled = blocked;
  el('breakdownPanel').hidden = document.querySelector('.compare-grid').hidden = blocked;
  if (blocked) {
    el('verdictTitle').textContent = t.amountPaused;
    for (const id of ['netTaxA','netTaxB','verdictSavings','breakdownBody','exclusionNotice']) el(id).textContent = '';
    el('exclusionNotice').hidden = true;
  }
  return blocked;
}

function syncInputsFromState() {
  el('year114Btn').classList.toggle('is-active', state.year === '114');
  el('year115Btn').classList.toggle('is-active', state.year === '115');
  el('year114Btn').setAttribute('aria-pressed', String(state.year === '114'));
  el('year115Btn').setAttribute('aria-pressed', String(state.year === '115'));

  const isMarried = state.filingStatus === 'married';
  el('statusSingleBtn').classList.toggle('is-active', !isMarried);
  el('statusMarriedBtn').classList.toggle('is-active', isMarried);
  el('statusSingleBtn').setAttribute('aria-pressed', String(!isMarried));
  el('statusMarriedBtn').setAttribute('aria-pressed', String(isMarried));
  el('salary2Wrap').hidden = !isMarried;

  for (const id of CURRENCY_FIELDS) {
    const input = el(id);
    if (!input) continue;
    if (document.activeElement !== input) {
      input.value = invalidAmounts.get(id) ?? formatInt(state[id]);
    }
  }

  el('elderlySelfVal').textContent = String(state.elderlySelfSpouse);
  el('depUnder70Val').textContent = String(state.dependentsUnder70);
  el('dep70PlusVal').textContent = String(state.dependents70Plus);
  el('disabilityVal').textContent = String(state.disabilityCount);
  el('ltcVal').textContent = String(state.longTermCareCount);
  el('preschoolVal').textContent = String(state.preschoolCount);
  el('tuitionVal').textContent = String(state.tuitionCount);
}

function renderResults() {
  if (renderAmountErrors(messages[currentLang] || messages.en)) return;
  const t = messages[currentLang] || messages.en;
  const res = calculateTaxComparison(state);

  const titleEl = el('verdictTitle');
  const savingsEl = el('verdictSavings');
  if (res.recommendation === 'merged') {
    titleEl.textContent = t.verdictMerged;
    savingsEl.textContent = t.savingsPrefix + formatNTD(res.savings);
  } else if (res.recommendation === 'flat28') {
    titleEl.textContent = t.verdictFlat28;
    savingsEl.textContent = t.savingsPrefix + formatNTD(res.savings);
  } else {
    titleEl.textContent = t.verdictTie;
    savingsEl.textContent = res.planA.netTax === 0 ? t.noTaxHint : t.savingsTie;
  }

  el('cardPlanA').classList.toggle('is-winner', res.recommendation !== 'flat28');
  el('cardPlanB').classList.toggle('is-winner', res.recommendation === 'flat28');

  const rateA = Math.round(res.planA.progressive.rate * 100) + '%';
  const rateB = Math.round(res.planB.progressive.rate * 100) + '% + 28%';
  el('rateBadgeA').textContent = rateA;
  el('rateBadgeB').textContent = rateB;

  const isRefundA = res.planA.netTax < 0;
  el('taxLabelA').textContent = isRefundA ? t.refundLabel : t.payableLabel;
  const outA = el('netTaxA');
  outA.textContent = formatNTD(res.planA.netTax);
  outA.classList.toggle('is-refund', isRefundA);

  el('taxLabelB').textContent = t.payableLabel;
  el('netTaxB').textContent = formatNTD(res.planB.netTax);

  el('dedMetaA').textContent =
    (res.planA.usedItemized ? t.deductionItem : t.deductionStd) +
    ' · ' + formatNTD(res.planA.chosenDeduction);
  el('dedMetaB').textContent =
    (res.planB.usedItemized ? t.deductionItem : t.deductionStd) +
    ' · ' + formatNTD(res.planB.chosenDeduction);

  el('basicMetaA').textContent = t.basicLivingShort + ': ' + formatNTD(res.planA.basicLivingDiff);
  el('basicMetaB').textContent = t.basicLivingShort + ': ' + formatNTD(res.planB.basicLivingDiff);

  el('deductionChoiceNote').textContent = res.planA.usedItemized
    ? t.deductionAppliedItem
    : t.deductionAppliedStd;

  const notes = [];
  if (res.planA.excludedBy === 'rate20') notes.push('A: ' + t.excludedNoteRate20);
  else if (res.planA.excludedBy === 'amt750') notes.push('A: ' + t.excludedNoteAmt);
  if (res.planB.excludedBy === 'flat28') notes.push('B: ' + t.excludedNoteFlat28);

  const exclEl = el('exclusionNotice');
  exclEl.hidden = notes.length === 0;
  exclEl.textContent = notes.join(' / ');

  const rows = [
    [t.rowGross, formatNTD(res.planA.grossIncome), formatNTD(res.planB.grossIncome)],
    [t.rowExemptions, formatNTD(res.planA.exemptions), formatNTD(res.planB.exemptions)],
    [t.rowDeduction, formatNTD(res.planA.chosenDeduction), formatNTD(res.planB.chosenDeduction)],
    [t.rowSalaryDed, formatNTD(res.planA.salaryDeduction), formatNTD(res.planB.salaryDeduction)],
    [t.rowSavingsDed, formatNTD(res.planA.savingsDeduction), formatNTD(res.planB.savingsDeduction)],
    [t.rowDisabilityDed, formatNTD(res.planA.disabilityDeduction), formatNTD(res.planB.disabilityDeduction)],
    [t.rowTuitionDed, formatNTD(res.planA.tuitionDeduction), formatNTD(res.planB.tuitionDeduction)],
    [t.rowPreschoolDed, formatNTD(res.planA.preschoolDeduction), formatNTD(res.planB.preschoolDeduction)],
    [t.rowLtcDed, formatNTD(res.planA.ltcDeduction), formatNTD(res.planB.ltcDeduction)],
    [t.rowRentDed, formatNTD(res.planA.rentDeduction), formatNTD(res.planB.rentDeduction)],
    [t.rowBasicLivingDiff, formatNTD(res.planA.basicLivingDiff), formatNTD(res.planB.basicLivingDiff)],
    [t.rowNetIncome, formatNTD(res.planA.netIncome), formatNTD(res.planB.netIncome)],
    [t.rowProgTax, formatNTD(res.planA.progressive.tax), formatNTD(res.planB.progressive.tax)],
    [t.rowDivCredit, '−' + formatNTD(res.planA.dividendCredit), '—'],
    [t.rowDivFlat, '—', '+' + formatNTD(res.planB.dividendFlatTax)],
    [
      t.rowFinalTax,
      (res.planA.netTax < 0 ? '(' + formatNTD(res.planA.netTax) + ')' : formatNTD(res.planA.netTax)),
      formatNTD(res.planB.netTax),
      true
    ]
  ];

  const tbody = el('breakdownBody');
  tbody.textContent = '';
  for (const [label, valA, valB, isTotal] of rows) {
    const tr = document.createElement('tr');
    if (isTotal) tr.className = 'row-total';
    const td0 = document.createElement('td');
    td0.textContent = label;
    const td1 = document.createElement('td');
    td1.className = 'num';
    td1.textContent = valA;
    const td2 = document.createElement('td');
    td2.className = 'num';
    td2.textContent = valB;
    tr.append(td0, td1, td2);
    tbody.appendChild(tr);
  }
}

function updateState(partial) {
  state = sanitizeTaxState({ ...state, ...partial });
  if (!amountBlocked()) saveState(state);
  syncInputsFromState();
  renderResults();
}

function translate() {
  const code = choice || detectLanguage(navigator.languages, navigator.language);
  currentLang = code;
  const t = messages[code];
  document.documentElement.lang = code;
  document.documentElement.dir = code === 'ar' ? 'rtl' : 'ltr';
  document.title = t.appTitle;
  language.options[0].textContent = t.auto;
  language.value = choice || 'auto';
  for (const id of ['language', 'help', 'close']) el(id).setAttribute('aria-label', t[id]);
  for (const node of document.querySelectorAll('[data-text]')) node.textContent = t[node.dataset.text];
  renderBoldText(el('helpOverviewBody'), t.helpOverviewBody);
  renderBoldText(el('helpPrivacyBody'), t.helpPrivacyBody);
  const fb = el('feedback');
  if (fb) {
    const ver = typeof RELEASE === 'string' ? RELEASE : '';
    const params = new URLSearchParams({ app: 'tw-income-tax', v: ver, lang: code });
    fb.setAttribute('href', 'https://peterkuo.github.io/webApps/feedback/?' + params.toString());
  }
  syncInputsFromState();
  renderResults();
}

language.onchange = () => {
  choice = matchLanguage(language.value);
  try {
    if (choice) localStorage.setItem(langStorageKey, choice);
    else localStorage.removeItem(langStorageKey);
  } catch {}
  if (location.protocol !== 'file:') {
    const url = new URL(location.href);
    url.searchParams.delete('lang');
    history.replaceState(null, '', url);
  }
  translate();
};

window.addEventListener('languagechange', () => { if (!choice) translate(); });
el('help').onclick = () => dialog.showModal();

// Segmented toggles
el('year114Btn').onclick = () => updateState({ year: '114' });
el('year115Btn').onclick = () => updateState({ year: '115' });
el('statusSingleBtn').onclick = () => updateState({ filingStatus: 'single' });
el('statusMarriedBtn').onclick = () => updateState({ filingStatus: 'married' });

// Keep invalid text local to the field. Never derive a tax amount from part of it.
for (const id of [...CURRENCY_FIELDS, ...ITEMIZED_PARTS]) {
  const input = el(id);
  input.addEventListener('input', () => {
    const n = checkAmount(id, input.value);
    if (CURRENCY_FIELDS.includes(id) && n !== null) updateState({ [id]: n });
    else renderResults();
  });
  input.addEventListener('blur', () => {
    const n = parseNumericInput(input.value);
    if (n !== null) input.value = formatInt(n);
  });
}
el('applyItemizedSumBtn').onclick = () => {
  const parts = ITEMIZED_PARTS.map(id => parseNumericInput(el(id).value));
  const sum = parts.reduce((a,b) => a + b, 0);
  if (parts.includes(null) || sum > 999999999) return;
  invalidAmounts.delete('itemizedDeduction');
  updateState({ itemizedDeduction: sum });
};

// Headcount steppers
function wireStepper(minusId, plusId, key, maxFn) {
  el(minusId).onclick = () => updateState({ [key]: Math.max(0, state[key] - 1) });
  el(plusId).onclick = () => {
    const max = typeof maxFn === 'function' ? maxFn() : 20;
    updateState({ [key]: Math.min(max, state[key] + 1) });
  };
}
wireStepper('elderlySelfMinus', 'elderlySelfPlus', 'elderlySelfSpouse', () => (state.filingStatus === 'married' ? 2 : 1));
wireStepper('depUnder70Minus', 'depUnder70Plus', 'dependentsUnder70');
wireStepper('dep70PlusMinus', 'dep70PlusPlus', 'dependents70Plus');
wireStepper('disabilityMinus', 'disabilityPlus', 'disabilityCount');
wireStepper('ltcMinus', 'ltcPlus', 'longTermCareCount');
wireStepper('preschoolMinus', 'preschoolPlus', 'preschoolCount');
wireStepper('tuitionMinus', 'tuitionPlus', 'tuitionCount');

function buildShareUrl() {
  const params = new URLSearchParams();
  for (const [shortKey, stateKey] of Object.entries(HASH_KEYS)) {
    const v = state[stateKey];
    if (v !== 0 && v !== 'single' && v !== '114') params.set(shortKey, String(v));
  }
  const base = location.protocol === 'file:' ? 'https://peterkuo.github.io/tw-income-tax/' : location.href.split('#')[0];
  const qs = params.toString();
  return qs ? base + '#' + qs : base;
}

function buildSummaryText(includeUrl) {
  const t = messages[currentLang] || messages.en;
  const res = calculateTaxComparison(state);
  const verdictLine = res.recommendation === 'merged'
    ? `${t.verdictMerged} (${t.savingsPrefix}${formatNTD(res.savings)})`
    : res.recommendation === 'flat28'
      ? `${t.verdictFlat28} (${t.savingsPrefix}${formatNTD(res.savings)})`
      : t.verdictTie;
  const taxAStr = res.planA.netTax < 0
    ? `${t.refundLabel} ${formatNTD(res.planA.netTax)}`
    : `${t.payableLabel} ${formatNTD(res.planA.netTax)}`;
  const lines = [
    t.shareSummaryHeader,
    `${t.yearLabel}: ${res.year === '115' ? t.year115 : t.year114}`,
    `${t.verdictLabel}: ${verdictLine}`,
    `• ${t.planATitle}: ${taxAStr}`,
    `• ${t.planBTitle}: ${t.payableLabel} ${formatNTD(res.planB.netTax)}`
  ];
  if (includeUrl) lines.push(`${t.shareSummaryLink}: ${buildShareUrl()}`);
  return lines.join('\n');
}

async function copyTextSafe(text) {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {}
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    return ok;
  } catch {
    return false;
  }
}

el('copySummaryBtn').onclick = async () => {
  if (amountBlocked()) return;
  const t = messages[currentLang] || messages.en;
  const ok = await copyTextSafe(buildSummaryText(false));
  if (ok) showToast(t.copiedSummary);
};

el('shareBtn').onclick = async () => {
  if (amountBlocked()) return;
  const t = messages[currentLang] || messages.en;
  const url = buildShareUrl();
  const text = buildSummaryText(false);
  if (navigator.share) {
    try {
      await navigator.share({ title: t.appTitle, text, url });
      showToast(t.sharedResult);
      return;
    } catch (err) {
      if (err?.name === 'AbortError') return;
    }
  }
  const ok = await copyTextSafe(buildSummaryText(true));
  if (ok) showToast(t.sharedFallback);
};

el('presetBtn').onclick = () => {
  const t = messages[currentLang] || messages.en;
  const preset = TAX_PRESETS[presetIndex % TAX_PRESETS.length];
  presetIndex++;
  for (const id of CURRENCY_FIELDS) invalidAmounts.delete(id);
  updateState(preset.state);
  const labelMap = {
    starter: t.presetStarter,
    family: t.presetFamily,
    highDividend: t.presetHighDividend
  };
  showToast(t.presetLoaded + (labelMap[preset.id] || preset.id));
};

el('resetBtn').onclick = () => {
  const t = messages[currentLang] || messages.en;
  undoSnapshot = { state, invalid: new Map(invalidAmounts), parts: ITEMIZED_PARTS.map(id => el(id).value) };
  invalidAmounts.clear();
  for (const id of ITEMIZED_PARTS) el(id).value = '0';
  updateState(defaultTaxState());
  if (location.protocol !== 'file:' && location.hash) {
    history.replaceState(null, '', location.pathname + location.search);
  }
  showToast(t.resetDone, { durationMs: 4500, allowUndo: true });
};

undoBtn.onclick = () => {
  if (!undoSnapshot) return;
  const prev = undoSnapshot;
  undoSnapshot = null;
  hideToast();
  invalidAmounts.clear();
  for (const [id, text] of prev.invalid) invalidAmounts.set(id, text);
  ITEMIZED_PARTS.forEach((id,i) => { el(id).value = prev.parts[i]; });
  updateState(prev.state);
};

translate();

;(() => {
  const b = typeof document !== 'undefined' && document.getElementById('helpShareApp');
  if (!b || b.dataset.boundShareApp) return;
  b.dataset.boundShareApp = '1';
  b.addEventListener('click', async () => {
    const u = (location.protocol === 'http:' || location.protocol === 'https:') ? (location.origin + location.pathname) : location.href;
    const title = document.title || '';
    try {
      if (navigator.share) { await navigator.share({ title, url: u }); return; }
    } catch (e) { if (e && e.name === 'AbortError') return; }
    try { await navigator.clipboard.writeText(u); } catch { window.prompt('URL', u); }
  });
})();
