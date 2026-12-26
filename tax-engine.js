'use strict';

/**
 * Pure Taiwan Comprehensive Income Tax & Dividend Optimizer Engine.
 * Supports 114年度 (2025 income, filed May 2026) and 115年度 (2026 income, filed May 2027).
 * Zero DOM dependencies so it runs identically in browsers, offline.html, and Node tests.
 */

const TAX_YEARS = Object.freeze({
  '114': Object.freeze({
    id: '114',
    exemption: 97000,
    exemption70: 145500,
    stdSingle: 131000,
    stdMarried: 262000,
    salaryCap: 218000,
    savingsCap: 270000,
    disability: 218000,
    tuitionCap: 25000,
    preschoolFirst: 150000,
    preschoolExtra: 225000,
    longTermCare: 180000,
    rentCap: 180000,
    basicLiving: 213000,
    dividendCreditRate: 0.085,
    dividendCreditCap: 80000,
    dividendFlatRate: 0.28,
    wealthExclusionBracketRate: 0.20,
    amtThreshold: 7500000,
    brackets: Object.freeze([
      Object.freeze({ upTo: 590000, rate: 0.05, diff: 0 }),
      Object.freeze({ upTo: 1330000, rate: 0.12, diff: 41300 }),
      Object.freeze({ upTo: 2660000, rate: 0.20, diff: 147700 }),
      Object.freeze({ upTo: 4980000, rate: 0.30, diff: 413700 }),
      Object.freeze({ upTo: Infinity, rate: 0.40, diff: 911700 })
    ])
  }),
  '115': Object.freeze({
    id: '115',
    exemption: 101000,
    exemption70: 151500,
    stdSingle: 136000,
    stdMarried: 272000,
    salaryCap: 227000,
    savingsCap: 270000,
    disability: 227000,
    tuitionCap: 25000,
    preschoolFirst: 150000,
    preschoolExtra: 225000,
    longTermCare: 180000,
    rentCap: 180000,
    basicLiving: 220000,
    dividendCreditRate: 0.085,
    dividendCreditCap: 80000,
    dividendFlatRate: 0.28,
    wealthExclusionBracketRate: 0.20,
    amtThreshold: 7500000,
    brackets: Object.freeze([
      Object.freeze({ upTo: 610000, rate: 0.05, diff: 0 }),
      Object.freeze({ upTo: 1380000, rate: 0.12, diff: 42700 }),
      Object.freeze({ upTo: 2770000, rate: 0.20, diff: 153100 }),
      Object.freeze({ upTo: 5190000, rate: 0.30, diff: 430100 }),
      Object.freeze({ upTo: Infinity, rate: 0.40, diff: 949100 })
    ])
  })
});

function nonNegInt(value, max = 999999999) {
  const n = Number(value);
  if (!Number.isFinite(n) || n < 0) return 0;
  return Math.min(max, Math.round(n));
}

function defaultTaxState() {
  return {
    year: '114',
    filingStatus: 'single',
    salary1: 0,
    salary2: 0,
    dividend: 0,
    interest: 0,
    otherIncome: 0,
    elderlySelfSpouse: 0,
    dependentsUnder70: 0,
    dependents70Plus: 0,
    disabilityCount: 0,
    longTermCareCount: 0,
    preschoolCount: 0,
    tuitionCount: 0,
    rentExpense: 0,
    itemizedDeduction: 0
  };
}

function sanitizeTaxState(raw) {
  const base = defaultTaxState();
  if (!raw || typeof raw !== 'object') return base;
  const year = Object.hasOwn(TAX_YEARS, String(raw.year)) ? String(raw.year) : base.year;
  const filingStatus = raw.filingStatus === 'married' ? 'married' : 'single';
  const maxElderlySelf = filingStatus === 'married' ? 2 : 1;
  return {
    year,
    filingStatus,
    salary1: nonNegInt(raw.salary1),
    salary2: filingStatus === 'married' ? nonNegInt(raw.salary2) : 0,
    dividend: nonNegInt(raw.dividend),
    interest: nonNegInt(raw.interest),
    otherIncome: nonNegInt(raw.otherIncome),
    elderlySelfSpouse: Math.min(maxElderlySelf, nonNegInt(raw.elderlySelfSpouse, 2)),
    dependentsUnder70: nonNegInt(raw.dependentsUnder70, 20),
    dependents70Plus: nonNegInt(raw.dependents70Plus, 20),
    disabilityCount: nonNegInt(raw.disabilityCount, 20),
    longTermCareCount: nonNegInt(raw.longTermCareCount, 20),
    preschoolCount: nonNegInt(raw.preschoolCount, 20),
    tuitionCount: nonNegInt(raw.tuitionCount, 20),
    rentExpense: nonNegInt(raw.rentExpense),
    itemizedDeduction: nonNegInt(raw.itemizedDeduction)
  };
}

function computeProgressiveTax(netIncome, brackets) {
  const taxable = Math.max(0, Math.round(netIncome));
  for (let i = 0; i < brackets.length; i++) {
    const b = brackets[i];
    if (taxable <= b.upTo) {
      const tax = Math.max(0, Math.round(taxable * b.rate - b.diff));
      const nextBracketAt = Number.isFinite(b.upTo) ? b.upTo + 1 : null;
      const roomInBracket = Number.isFinite(b.upTo) ? b.upTo - taxable : null;
      return {
        taxable,
        rate: b.rate,
        diff: b.diff,
        tax,
        bracketIndex: i,
        nextBracketAt,
        roomInBracket
      };
    }
  }
  const last = brackets[brackets.length - 1];
  return {
    taxable,
    rate: last.rate,
    diff: last.diff,
    tax: Math.max(0, Math.round(taxable * last.rate - last.diff)),
    bracketIndex: brackets.length - 1,
    nextBracketAt: null,
    roomInBracket: null
  };
}

function computePlan({
  yearSpec,
  grossIncome,
  exemptions,
  totalPersons,
  standardDeduction,
  itemizedDeduction,
  salaryDeduction,
  savingsDeduction,
  disabilityDeduction,
  tuitionDeduction,
  preschoolDeduction,
  rawLtcDeduction,
  rawRentDeduction,
  forceExcludeWealthDeductions
}) {
  const usedItemized = itemizedDeduction > standardDeduction;
  const chosenDeduction = usedItemized ? itemizedDeduction : standardDeduction;
  const basicLivingTotal = totalPersons * yearSpec.basicLiving;

  const evalWithWealth = (ltcDed, rentDed) => {
    const comparisonBase =
      exemptions +
      chosenDeduction +
      savingsDeduction +
      disabilityDeduction +
      tuitionDeduction +
      preschoolDeduction +
      ltcDed +
      rentDed;
    const basicLivingDiff = Math.max(0, basicLivingTotal - comparisonBase);
    const totalSubtracted =
      exemptions +
      chosenDeduction +
      salaryDeduction +
      savingsDeduction +
      disabilityDeduction +
      tuitionDeduction +
      preschoolDeduction +
      ltcDed +
      rentDed +
      basicLivingDiff;
    const netIncome = Math.max(0, grossIncome - totalSubtracted);
    const prog = computeProgressiveTax(netIncome, yearSpec.brackets);
    return {
      comparisonBase,
      basicLivingDiff,
      totalSubtracted,
      netIncome,
      prog
    };
  };

  let ltcDeduction = forceExcludeWealthDeductions ? 0 : rawLtcDeduction;
  let rentDeduction = forceExcludeWealthDeductions ? 0 : rawRentDeduction;
  let excludedBy = forceExcludeWealthDeductions && (rawLtcDeduction > 0 || rawRentDeduction > 0) ? 'flat28' : null;

  let evalResult = evalWithWealth(ltcDeduction, rentDeduction);

  // If Plan A (merged) still reaches >= 20% bracket after deducting LTC/Rent, or gross exceeds AMT 7.5M threshold
  if (!forceExcludeWealthDeductions && (rawLtcDeduction > 0 || rawRentDeduction > 0)) {
    const hit20 = evalResult.prog.rate >= yearSpec.wealthExclusionBracketRate;
    const hitAmt = grossIncome > yearSpec.amtThreshold;
    if (hit20 || hitAmt) {
      ltcDeduction = 0;
      rentDeduction = 0;
      excludedBy = hit20 ? 'rate20' : 'amt750';
      evalResult = evalWithWealth(0, 0);
    }
  }

  return {
    grossIncome,
    exemptions,
    totalPersons,
    standardDeduction,
    itemizedDeduction,
    chosenDeduction,
    usedItemized,
    deductionAdvantage: Math.abs(itemizedDeduction - standardDeduction),
    salaryDeduction,
    savingsDeduction,
    disabilityDeduction,
    tuitionDeduction,
    preschoolDeduction,
    rawLtcDeduction,
    rawRentDeduction,
    ltcDeduction,
    rentDeduction,
    excludedBy,
    basicLivingTotal,
    basicLivingDiff: evalResult.basicLivingDiff,
    comparisonBase: evalResult.comparisonBase,
    totalSubtracted: evalResult.totalSubtracted,
    netIncome: evalResult.netIncome,
    progressive: evalResult.prog
  };
}

function calculateTaxComparison(rawInput) {
  const input = sanitizeTaxState(rawInput);
  const y = TAX_YEARS[input.year];

  const selfSpouseCount = input.filingStatus === 'married' ? 2 : 1;
  const elderlySelf = Math.min(input.elderlySelfSpouse, selfSpouseCount);
  const under70Self = selfSpouseCount - elderlySelf;

  const totalPersons = selfSpouseCount + input.dependentsUnder70 + input.dependents70Plus;
  const exemptions =
    (under70Self + input.dependentsUnder70) * y.exemption +
    (elderlySelf + input.dependents70Plus) * y.exemption70;

  const standardDeduction = input.filingStatus === 'married' ? y.stdMarried : y.stdSingle;
  const salaryTotal = input.salary1 + input.salary2;
  const salaryDeduction =
    Math.min(input.salary1, y.salaryCap) +
    (input.filingStatus === 'married' ? Math.min(input.salary2, y.salaryCap) : 0);

  const savingsDeduction = Math.min(input.interest, y.savingsCap);
  const disabilityDeduction = input.disabilityCount * y.disability;
  const tuitionDeduction = input.tuitionCount * y.tuitionCap;
  const preschoolDeduction =
    input.preschoolCount > 0
      ? y.preschoolFirst + Math.max(0, input.preschoolCount - 1) * y.preschoolExtra
      : 0;

  const rawLtcDeduction = input.longTermCareCount * y.longTermCare;
  const rawRentDeduction = Math.min(input.rentExpense, y.rentCap);

  const nonDividendGross = salaryTotal + input.interest + input.otherIncome;
  const totalGrossWithDiv = nonDividendGross + input.dividend;

  // Plan A: 8.5% Merged Dividend Credit
  const planADetails = computePlan({
    yearSpec: y,
    grossIncome: totalGrossWithDiv,
    exemptions,
    totalPersons,
    standardDeduction,
    itemizedDeduction: input.itemizedDeduction,
    salaryDeduction,
    savingsDeduction,
    disabilityDeduction,
    tuitionDeduction,
    preschoolDeduction,
    rawLtcDeduction,
    rawRentDeduction,
    forceExcludeWealthDeductions: false
  });
  const rawCredit = Math.round(input.dividend * y.dividendCreditRate);
  const dividendCredit = Math.min(rawCredit, y.dividendCreditCap);
  const creditCapped = rawCredit > y.dividendCreditCap;
  const netTaxA = planADetails.progressive.tax - dividendCredit;

  // Plan B: 28% Flat Separate Dividend Tax
  const planBDetails = computePlan({
    yearSpec: y,
    grossIncome: nonDividendGross,
    exemptions,
    totalPersons,
    standardDeduction,
    itemizedDeduction: input.itemizedDeduction,
    salaryDeduction,
    savingsDeduction,
    disabilityDeduction,
    tuitionDeduction,
    preschoolDeduction,
    rawLtcDeduction,
    rawRentDeduction,
    forceExcludeWealthDeductions: true
  });
  const dividendFlatTax = Math.round(input.dividend * y.dividendFlatRate);
  const netTaxB = planBDetails.progressive.tax + dividendFlatTax;

  let recommendation = 'tie';
  if (netTaxA < netTaxB) recommendation = 'merged';
  else if (netTaxB < netTaxA) recommendation = 'flat28';

  const savings = Math.abs(netTaxA - netTaxB);

  return {
    year: y.id,
    yearSpec: y,
    input,
    nonDividendGross,
    totalGrossWithDiv,
    salaryTotal,
    recommendation,
    savings,
    planA: {
      ...planADetails,
      dividend: input.dividend,
      dividendCredit,
      creditCapped,
      netTax: netTaxA
    },
    planB: {
      ...planBDetails,
      dividend: input.dividend,
      dividendFlatTax,
      netTax: netTaxB
    }
  };
}

const TAX_PRESETS = Object.freeze([
  Object.freeze({
    id: 'starter',
    state: Object.freeze({
      year: '114',
      filingStatus: 'single',
      salary1: 850000,
      salary2: 0,
      dividend: 180000,
      interest: 12000,
      otherIncome: 0,
      elderlySelfSpouse: 0,
      dependentsUnder70: 0,
      dependents70Plus: 0,
      disabilityCount: 0,
      longTermCareCount: 0,
      preschoolCount: 0,
      tuitionCount: 0,
      rentExpense: 144000,
      itemizedDeduction: 0
    })
  }),
  Object.freeze({
    id: 'family',
    state: Object.freeze({
      year: '114',
      filingStatus: 'married',
      salary1: 1600000,
      salary2: 950000,
      dividend: 600000,
      interest: 35000,
      otherIncome: 0,
      elderlySelfSpouse: 0,
      dependentsUnder70: 2,
      dependents70Plus: 1,
      disabilityCount: 0,
      longTermCareCount: 1,
      preschoolCount: 1,
      tuitionCount: 0,
      rentExpense: 0,
      itemizedDeduction: 180000
    })
  }),
  Object.freeze({
    id: 'highDividend',
    state: Object.freeze({
      year: '114',
      filingStatus: 'married',
      salary1: 3600000,
      salary2: 1200000,
      dividend: 3200000,
      interest: 80000,
      otherIncome: 0,
      elderlySelfSpouse: 0,
      dependentsUnder70: 1,
      dependents70Plus: 0,
      disabilityCount: 0,
      longTermCareCount: 0,
      preschoolCount: 0,
      tuitionCount: 1,
      rentExpense: 0,
      itemizedDeduction: 310000
    })
  })
]);

if (typeof module !== 'undefined') {
  module.exports = {
    TAX_YEARS,
    TAX_PRESETS,
    defaultTaxState,
    sanitizeTaxState,
    computeProgressiveTax,
    calculateTaxComparison
  };
}
