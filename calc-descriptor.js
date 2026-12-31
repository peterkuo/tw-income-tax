'use strict';
// Auto-generated calculator-kit descriptor payload for classic script & CommonJS adapters.
(function (root) {
  const descriptor = Object.freeze({
  "schemaVersion": "1.0.0",
  "id": "tw-income-tax",
  "revision": "1.1.0",
  "mode": "production",
  "templates": [
    "A",
    "B"
  ],
  "crossPeriodPolicy": "eventDate",
  "LAW_META": {
    "region": "TW",
    "jurisdiction": "Taiwan (Ministry of Finance / National Taxation Bureau)",
    "taxYear": 2026,
    "effectiveFrom": "2026-01-01",
    "effectiveTo": "2026-12-31",
    "reviewDue": "2027-01-15",
    "authority": "Ministry of Finance Taiwan (財政部賦稅署 / 國稅局)",
    "officialUrl": "https://www.dot.gov.tw/",
    "checkedAt": "2027-01-01",
    "timeZone": "Asia/Taipei",
    "sources": [
      "Ministry of Finance Taiwan (財政部賦稅署) — 115年度 (2026) 綜合所得稅免稅額 NT$101,000（70歲以上 NT$151,500）、標準扣除額 NT$136,000／NT$272,000、薪資特別扣除額 NT$227,000、基本生活費 NT$220,000 及課稅級距（61萬／138萬／277萬／519萬）。",
      "National Taxation Bureau of Taipei (財政部臺北國稅局) — 所得稅法第15條股利所得二擇一（8.5% 合併計稅抵減上限 NT$80,000 vs 28% 分開計稅）與 114年度（2025）比較級距。"
    ],
    "exclusions": [
      "Uses the standard deduction (標準扣除額) and core personal/salary/basic-living deductions; itemized deductions, savings/tuition/preschool/LTC/rent special deductions, and Alternative Minimum Tax (AMT, 基本稅額 750萬) are not modeled.",
      "Does not model overseas income, non-resident withholding, or separate spousal filing permutations beyond standard joint filing."
    ],
    "assumptions": [
      "All TWD amounts are exact integer NTD with HALF_UP rounding.",
      "Spouse salary is included only when Filing Status is set to Married Joint; when Single, spouse salary is ignored cleanly."
    ]
  },
  "privacy": {
    "storage": "optIn",
    "share": "none",
    "shareFields": [],
    "allowSensitiveShare": false
  },
  "ruleSets": [
    {
      "id": "tw-mof-iit-2026",
      "from": "2026-01-01",
      "toExclusive": "2027-01-01",
      "paramsRef": "tw2026"
    }
  ],
  "format": {
    "currency": "TWD",
    "moneyDigits": 0,
    "decimal": ".",
    "group": ",",
    "date": "YYYY-MM-DD",
    "rounding": "HALF_UP"
  },
  "inputs": [
    {
      "id": "taxYear",
      "type": "enum",
      "options": [
        "2026",
        "2025"
      ],
      "default": "2026",
      "privacy": "private",
      "required": true
    },
    {
      "id": "filingStatus",
      "type": "enum",
      "options": [
        "single",
        "married"
      ],
      "default": "single",
      "privacy": "private",
      "required": true
    },
    {
      "id": "grossSalaryTwd",
      "type": "money",
      "min": "0",
      "max": "100000000",
      "default": "1000000",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "spouseSalaryTwd",
      "type": "money",
      "min": "0",
      "max": "100000000",
      "default": "0",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "dividendTwd",
      "type": "money",
      "min": "0",
      "max": "100000000",
      "default": "180000",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "dependentsUnder70",
      "type": "integer",
      "min": "0",
      "max": "10",
      "default": "0",
      "privacy": "private",
      "required": true
    },
    {
      "id": "dependents70Plus",
      "type": "integer",
      "min": "0",
      "max": "10",
      "default": "0",
      "privacy": "private",
      "required": true
    }
  ],
  "params": {
    "tw2026": {
      "zero": "0",
      "one": "1",
      "two": "2",
      "twentyEight": "28",
      "eightyFive": "85",
      "hundred": "100",
      "thousand": "1000",
      "tenThousand": "10000",
      "divCreditCap": "80000",
      "ex2026": "101000",
      "ex70_2026": "151500",
      "stdSingle2026": "136000",
      "stdMarried2026": "272000",
      "salCap2026": "227000",
      "basicLiving2026": "220000",
      "ex2025": "97000",
      "ex70_2025": "145500",
      "stdSingle2025": "131000",
      "stdMarried2025": "262000",
      "salCap2025": "218000",
      "basicLiving2025": "213000",
      "validYearTable": {
        "2025": "1",
        "2026": "1"
      },
      "is2026Table": {
        "2025": "0",
        "2026": "1"
      },
      "validFilingTable": {
        "single": "1",
        "married": "1"
      },
      "isMarriedTable": {
        "single": "0",
        "married": "1"
      },
      "brackets2026": [
        {
          "upTo": "610000",
          "rateNum": "500"
        },
        {
          "upTo": "1380000",
          "rateNum": "1200"
        },
        {
          "upTo": "2770000",
          "rateNum": "2000"
        },
        {
          "upTo": "5190000",
          "rateNum": "3000"
        },
        {
          "upTo": null,
          "rateNum": "4000"
        }
      ],
      "brackets2025": [
        {
          "upTo": "590000",
          "rateNum": "500"
        },
        {
          "upTo": "1330000",
          "rateNum": "1200"
        },
        {
          "upTo": "2660000",
          "rateNum": "2000"
        },
        {
          "upTo": "4980000",
          "rateNum": "3000"
        },
        {
          "upTo": null,
          "rateNum": "4000"
        }
      ]
    }
  },
  "nodes": [
    {
      "id": "yearValidRaw",
      "op": "lookup.exact",
      "args": [
        "$p.validYearTable",
        "$in.taxYear"
      ]
    },
    {
      "id": "guardYear",
      "op": "round.clamp",
      "args": [
        "$n.yearValidRaw"
      ],
      "hardMin": "1",
      "hardMax": "1",
      "errorField": "taxYear"
    },
    {
      "id": "filingValidRaw",
      "op": "lookup.exact",
      "args": [
        "$p.validFilingTable",
        "$in.filingStatus"
      ]
    },
    {
      "id": "guardFiling",
      "op": "round.clamp",
      "args": [
        "$n.filingValidRaw"
      ],
      "hardMin": "1",
      "hardMax": "1",
      "errorField": "filingStatus"
    },
    {
      "id": "guardSalary",
      "op": "round.clamp",
      "args": [
        "$in.grossSalaryTwd"
      ],
      "hardMin": "0",
      "hardMax": "100000000",
      "errorField": "grossSalaryTwd"
    },
    {
      "id": "guardSpouseSalary",
      "op": "round.clamp",
      "args": [
        "$in.spouseSalaryTwd"
      ],
      "hardMin": "0",
      "hardMax": "100000000",
      "errorField": "spouseSalaryTwd"
    },
    {
      "id": "guardDividend",
      "op": "round.clamp",
      "args": [
        "$in.dividendTwd"
      ],
      "hardMin": "0",
      "hardMax": "100000000",
      "errorField": "dividendTwd"
    },
    {
      "id": "guardDepUnder70",
      "op": "round.clamp",
      "args": [
        "$in.dependentsUnder70"
      ],
      "hardMin": "0",
      "hardMax": "10",
      "errorField": "dependentsUnder70"
    },
    {
      "id": "guardDep70Plus",
      "op": "round.clamp",
      "args": [
        "$in.dependents70Plus"
      ],
      "hardMin": "0",
      "hardMax": "10",
      "errorField": "dependents70Plus"
    },
    {
      "id": "zeroVal",
      "op": "math.add",
      "args": [
        "$p.zero",
        "$p.zero"
      ]
    },
    {
      "id": "is2026Flag",
      "op": "lookup.exact",
      "args": [
        "$p.is2026Table",
        "$in.taxYear"
      ],
      "requires": [
        "$n.guardYear"
      ]
    },
    {
      "id": "is2026",
      "op": "logic.gt",
      "args": [
        "$n.is2026Flag",
        "$n.zeroVal"
      ]
    },
    {
      "id": "isMarriedFlag",
      "op": "lookup.exact",
      "args": [
        "$p.isMarriedTable",
        "$in.filingStatus"
      ],
      "requires": [
        "$n.guardFiling"
      ]
    },
    {
      "id": "isMarried",
      "op": "logic.gt",
      "args": [
        "$n.isMarriedFlag",
        "$n.zeroVal"
      ]
    },
    {
      "id": "exemptionPerPerson",
      "op": "logic.if",
      "args": [
        "$n.is2026",
        "$p.ex2026",
        "$p.ex2025"
      ]
    },
    {
      "id": "exemption70PerPerson",
      "op": "logic.if",
      "args": [
        "$n.is2026",
        "$p.ex70_2026",
        "$p.ex70_2025"
      ]
    },
    {
      "id": "stdSingleYear",
      "op": "logic.if",
      "args": [
        "$n.is2026",
        "$p.stdSingle2026",
        "$p.stdSingle2025"
      ]
    },
    {
      "id": "stdMarriedYear",
      "op": "logic.if",
      "args": [
        "$n.is2026",
        "$p.stdMarried2026",
        "$p.stdMarried2025"
      ]
    },
    {
      "id": "stdDeductionRaw",
      "op": "logic.if",
      "args": [
        "$n.isMarried",
        "$n.stdMarriedYear",
        "$n.stdSingleYear"
      ]
    },
    {
      "id": "stdDeductionTwd",
      "op": "math.add",
      "args": [
        "$n.stdDeductionRaw",
        "$n.zeroVal"
      ]
    },
    {
      "id": "salaryCapYear",
      "op": "logic.if",
      "args": [
        "$n.is2026",
        "$p.salCap2026",
        "$p.salCap2025"
      ]
    },
    {
      "id": "basicLivingPerPerson",
      "op": "logic.if",
      "args": [
        "$n.is2026",
        "$p.basicLiving2026",
        "$p.basicLiving2025"
      ]
    },
    {
      "id": "selfSpouseCount",
      "op": "logic.if",
      "args": [
        "$n.isMarried",
        "$p.two",
        "$p.one"
      ]
    },
    {
      "id": "under70Count",
      "op": "math.add",
      "args": [
        "$n.selfSpouseCount",
        "$in.dependentsUnder70"
      ],
      "requires": [
        "$n.guardDepUnder70"
      ]
    },
    {
      "id": "totalPersons",
      "op": "math.add",
      "args": [
        "$n.under70Count",
        "$in.dependents70Plus"
      ],
      "requires": [
        "$n.guardDep70Plus"
      ]
    },
    {
      "id": "exemptionsUnder70",
      "op": "math.mul",
      "args": [
        "$n.under70Count",
        "$n.exemptionPerPerson"
      ]
    },
    {
      "id": "exemptions70Plus",
      "op": "math.mul",
      "args": [
        "$in.dependents70Plus",
        "$n.exemption70PerPerson"
      ]
    },
    {
      "id": "exemptionsTwd",
      "op": "math.add",
      "args": [
        "$n.exemptionsUnder70",
        "$n.exemptions70Plus"
      ]
    },
    {
      "id": "effSpouseSalaryTwd",
      "op": "logic.if",
      "args": [
        "$n.isMarried",
        "$in.spouseSalaryTwd",
        "$n.zeroVal"
      ],
      "requires": [
        "$n.guardSpouseSalary"
      ]
    },
    {
      "id": "totalSalaryTwd",
      "op": "math.add",
      "args": [
        "$in.grossSalaryTwd",
        "$n.effSpouseSalaryTwd"
      ],
      "requires": [
        "$n.guardSalary"
      ]
    },
    {
      "id": "salaryDed1",
      "op": "math.min",
      "args": [
        "$in.grossSalaryTwd",
        "$n.salaryCapYear"
      ]
    },
    {
      "id": "salaryDed2",
      "op": "math.min",
      "args": [
        "$n.effSpouseSalaryTwd",
        "$n.salaryCapYear"
      ]
    },
    {
      "id": "salaryDeductionTwd",
      "op": "math.add",
      "args": [
        "$n.salaryDed1",
        "$n.salaryDed2"
      ]
    },
    {
      "id": "basicLivingTotalTwd",
      "op": "math.mul",
      "args": [
        "$n.totalPersons",
        "$n.basicLivingPerPerson"
      ]
    },
    {
      "id": "basicLivingBaseTwd",
      "op": "math.add",
      "args": [
        "$n.exemptionsTwd",
        "$n.stdDeductionTwd"
      ]
    },
    {
      "id": "basicLivingDiffRaw",
      "op": "math.sub",
      "args": [
        "$n.basicLivingTotalTwd",
        "$n.basicLivingBaseTwd"
      ]
    },
    {
      "id": "basicLivingDiffTwd",
      "op": "math.max",
      "args": [
        "$n.zeroVal",
        "$n.basicLivingDiffRaw"
      ]
    },
    {
      "id": "dedSum1",
      "op": "math.add",
      "args": [
        "$n.basicLivingBaseTwd",
        "$n.salaryDeductionTwd"
      ]
    },
    {
      "id": "totalDeductionsTwd",
      "op": "math.add",
      "args": [
        "$n.dedSum1",
        "$n.basicLivingDiffTwd"
      ]
    },
    {
      "id": "grossMergedTwd",
      "op": "math.add",
      "args": [
        "$n.totalSalaryTwd",
        "$in.dividendTwd"
      ],
      "requires": [
        "$n.guardDividend"
      ]
    },
    {
      "id": "netMergedRaw",
      "op": "math.sub",
      "args": [
        "$n.grossMergedTwd",
        "$n.totalDeductionsTwd"
      ]
    },
    {
      "id": "netIncomeMergedTwd",
      "op": "math.max",
      "args": [
        "$n.zeroVal",
        "$n.netMergedRaw"
      ]
    },
    {
      "id": "progA2026Node",
      "op": "tier.progressive",
      "args": [
        "$n.netIncomeMergedTwd",
        "$p.brackets2026"
      ],
      "thresholdScale": "$p.one",
      "rateDenominator": "10000",
      "roundAt": "total",
      "rounding": "HALF_UP"
    },
    {
      "id": "progA2025Node",
      "op": "tier.progressive",
      "args": [
        "$n.netIncomeMergedTwd",
        "$p.brackets2025"
      ],
      "thresholdScale": "$p.one",
      "rateDenominator": "10000",
      "roundAt": "total",
      "rounding": "HALF_UP"
    },
    {
      "id": "progA2026Val",
      "op": "math.add",
      "args": [
        "$n.progA2026Node",
        "$n.zeroVal"
      ]
    },
    {
      "id": "progA2025Val",
      "op": "math.add",
      "args": [
        "$n.progA2025Node",
        "$n.zeroVal"
      ]
    },
    {
      "id": "progTaxATwd",
      "op": "logic.if",
      "args": [
        "$n.is2026",
        "$n.progA2026Val",
        "$n.progA2025Val"
      ]
    },
    {
      "id": "hasNetMerged",
      "op": "logic.gt",
      "args": [
        "$n.netIncomeMergedTwd",
        "$n.zeroVal"
      ]
    },
    {
      "id": "rawMarginalA",
      "op": "logic.if",
      "args": [
        "$n.is2026",
        "$n.progA2026Node.marginalRateNum",
        "$n.progA2025Node.marginalRateNum"
      ]
    },
    {
      "id": "marginalRateABps",
      "op": "logic.if",
      "args": [
        "$n.hasNetMerged",
        "$n.rawMarginalA",
        "$n.zeroVal"
      ]
    },
    {
      "id": "rawDivCreditTwd",
      "op": "math.mulDivRound",
      "args": [
        "$in.dividendTwd",
        "$p.eightyFive",
        "$p.thousand"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "dividendCreditTwd",
      "op": "math.min",
      "args": [
        "$n.rawDivCreditTwd",
        "$p.divCreditCap"
      ]
    },
    {
      "id": "netTaxPlanATwd",
      "op": "math.sub",
      "args": [
        "$n.progTaxATwd",
        "$n.dividendCreditTwd"
      ]
    },
    {
      "id": "netSepRaw",
      "op": "math.sub",
      "args": [
        "$n.totalSalaryTwd",
        "$n.totalDeductionsTwd"
      ]
    },
    {
      "id": "netIncomeSepTwd",
      "op": "math.max",
      "args": [
        "$n.zeroVal",
        "$n.netSepRaw"
      ]
    },
    {
      "id": "progB2026Node",
      "op": "tier.progressive",
      "args": [
        "$n.netIncomeSepTwd",
        "$p.brackets2026"
      ],
      "thresholdScale": "$p.one",
      "rateDenominator": "10000",
      "roundAt": "total",
      "rounding": "HALF_UP"
    },
    {
      "id": "progB2025Node",
      "op": "tier.progressive",
      "args": [
        "$n.netIncomeSepTwd",
        "$p.brackets2025"
      ],
      "thresholdScale": "$p.one",
      "rateDenominator": "10000",
      "roundAt": "total",
      "rounding": "HALF_UP"
    },
    {
      "id": "progB2026Val",
      "op": "math.add",
      "args": [
        "$n.progB2026Node",
        "$n.zeroVal"
      ]
    },
    {
      "id": "progB2025Val",
      "op": "math.add",
      "args": [
        "$n.progB2025Node",
        "$n.zeroVal"
      ]
    },
    {
      "id": "progTaxBTwd",
      "op": "logic.if",
      "args": [
        "$n.is2026",
        "$n.progB2026Val",
        "$n.progB2025Val"
      ]
    },
    {
      "id": "hasNetSep",
      "op": "logic.gt",
      "args": [
        "$n.netIncomeSepTwd",
        "$n.zeroVal"
      ]
    },
    {
      "id": "rawMarginalB",
      "op": "logic.if",
      "args": [
        "$n.is2026",
        "$n.progB2026Node.marginalRateNum",
        "$n.progB2025Node.marginalRateNum"
      ]
    },
    {
      "id": "marginalRateBBps",
      "op": "logic.if",
      "args": [
        "$n.hasNetSep",
        "$n.rawMarginalB",
        "$n.zeroVal"
      ]
    },
    {
      "id": "dividendFlatTaxTwd",
      "op": "math.mulDivRound",
      "args": [
        "$in.dividendTwd",
        "$p.twentyEight",
        "$p.hundred"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "netTaxPlanBTwd",
      "op": "math.add",
      "args": [
        "$n.progTaxBTwd",
        "$n.dividendFlatTaxTwd"
      ]
    },
    {
      "id": "preferFlat28",
      "op": "logic.gt",
      "args": [
        "$n.netTaxPlanATwd",
        "$n.netTaxPlanBTwd"
      ]
    },
    {
      "id": "optimalNetTaxTwd",
      "op": "math.min",
      "args": [
        "$n.netTaxPlanATwd",
        "$n.netTaxPlanBTwd"
      ]
    },
    {
      "id": "higherNetTaxTwd",
      "op": "math.max",
      "args": [
        "$n.netTaxPlanATwd",
        "$n.netTaxPlanBTwd"
      ]
    },
    {
      "id": "dividendSavingsTwd",
      "op": "math.sub",
      "args": [
        "$n.higherNetTaxTwd",
        "$n.optimalNetTaxTwd"
      ]
    },
    {
      "id": "marginalRateBps",
      "op": "logic.if",
      "args": [
        "$n.preferFlat28",
        "$n.marginalRateBBps",
        "$n.marginalRateABps"
      ]
    },
    {
      "id": "isPositiveGross",
      "op": "logic.gt",
      "args": [
        "$n.grossMergedTwd",
        "$n.zeroVal"
      ]
    },
    {
      "id": "isPositiveTax",
      "op": "logic.gt",
      "args": [
        "$n.optimalNetTaxTwd",
        "$n.zeroVal"
      ]
    },
    {
      "id": "safeGrossDen",
      "op": "logic.if",
      "args": [
        "$n.isPositiveGross",
        "$n.grossMergedTwd",
        "$p.hundred"
      ]
    },
    {
      "id": "effRateRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.optimalNetTaxTwd",
        "$p.tenThousand",
        "$n.safeGrossDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "effRateIfPosTax",
      "op": "logic.if",
      "args": [
        "$n.isPositiveTax",
        "$n.effRateRaw",
        "$n.zeroVal"
      ]
    },
    {
      "id": "effectiveRateBps",
      "op": "logic.if",
      "args": [
        "$n.isPositiveGross",
        "$n.effRateIfPosTax",
        "$n.zeroVal"
      ]
    }
  ],
  "outputs": [
    {
      "id": "optimalNetTaxTwd",
      "ref": "$n.optimalNetTaxTwd",
      "type": "money",
      "primary": true
    },
    {
      "id": "netTaxPlanATwd",
      "ref": "$n.netTaxPlanATwd",
      "type": "money",
      "primary": false
    },
    {
      "id": "netTaxPlanBTwd",
      "ref": "$n.netTaxPlanBTwd",
      "type": "money",
      "primary": false
    },
    {
      "id": "preferFlat28",
      "ref": "$n.preferFlat28",
      "type": "boolean",
      "primary": false
    },
    {
      "id": "dividendSavingsTwd",
      "ref": "$n.dividendSavingsTwd",
      "type": "money",
      "primary": false
    },
    {
      "id": "grossMergedTwd",
      "ref": "$n.grossMergedTwd",
      "type": "money",
      "primary": false
    },
    {
      "id": "exemptionsTwd",
      "ref": "$n.exemptionsTwd",
      "type": "money",
      "primary": false
    },
    {
      "id": "stdDeductionTwd",
      "ref": "$n.stdDeductionTwd",
      "type": "money",
      "primary": false
    },
    {
      "id": "salaryDeductionTwd",
      "ref": "$n.salaryDeductionTwd",
      "type": "money",
      "primary": false
    },
    {
      "id": "basicLivingDiffTwd",
      "ref": "$n.basicLivingDiffTwd",
      "type": "money",
      "primary": false
    },
    {
      "id": "totalDeductionsTwd",
      "ref": "$n.totalDeductionsTwd",
      "type": "money",
      "primary": false
    },
    {
      "id": "netIncomeMergedTwd",
      "ref": "$n.netIncomeMergedTwd",
      "type": "money",
      "primary": false
    },
    {
      "id": "progTaxATwd",
      "ref": "$n.progTaxATwd",
      "type": "money",
      "primary": false
    },
    {
      "id": "dividendCreditTwd",
      "ref": "$n.dividendCreditTwd",
      "type": "money",
      "primary": false
    },
    {
      "id": "netIncomeSepTwd",
      "ref": "$n.netIncomeSepTwd",
      "type": "money",
      "primary": false
    },
    {
      "id": "progTaxBTwd",
      "ref": "$n.progTaxBTwd",
      "type": "money",
      "primary": false
    },
    {
      "id": "dividendFlatTaxTwd",
      "ref": "$n.dividendFlatTaxTwd",
      "type": "money",
      "primary": false
    },
    {
      "id": "marginalRateBps",
      "ref": "$n.marginalRateBps",
      "type": "integer",
      "primary": false
    },
    {
      "id": "effectiveRateBps",
      "ref": "$n.effectiveRateBps",
      "type": "integer",
      "primary": false
    }
  ],
  "layout": {
    "blocks": [
      {
        "type": "header"
      },
      {
        "type": "quickInputs"
      },
      {
        "type": "advanced"
      },
      {
        "type": "kpi"
      },
      {
        "type": "breakdown"
      },
      {
        "type": "actions"
      },
      {
        "type": "sources"
      }
    ]
  },
  "oracles": {
    "file": "tools/oracles/index.json"
  },
  "acceptance": {
    "desktopMaxWidth": 1280,
    "mobileMinWidth": 360,
    "capabilities": [
      "amount",
      "boundary",
      "field"
    ]
  }
});
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = descriptor;
  } else {
    root.CalculatorDescriptor = descriptor;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this));
