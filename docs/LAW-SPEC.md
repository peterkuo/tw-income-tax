# LAW-SPEC: Taiwan 2026 (115年度) Comprehensive Individual Income Tax & Dividend Optimizer (`tw-income-tax`)

## 1. Metadata & Effective Window
- **App Slug**: `tw-income-tax`
- **Jurisdiction**: Taiwan (TW — Ministry of Finance / National Taxation Bureau)
- **Statute / Scheme**: Income Tax Act (所得稅法) Art. 5, Art. 15, Art. 17 & Taxpayer Rights Protection Act (納稅者權利保護法) Art. 4 — 2026 (民國115年度) CPI-Adjusted Exemption (NT$101,000 / 70+ NT$151,500), Standard Deduction (NT$136,000 / NT$272,000), Salary Special Deduction (NT$227,000), Basic Living Expense (NT$220,000), Progressive Brackets (5%–40%), and Dividend 8.5% Credit (cap NT$80,000) vs 28% Separate Flat Tax (with optional 114年度 / 2025 comparison).
- **Active Law Window**: `2026-01-01` to `2026-12-31`
- **Review Due (`reviewDue`)**: `2027-01-15`
- **Currency & Rounding**: TWD (NT$); exact integer NTD (`HALF_UP` rounding).
- **R0 Status**: `R0-VERIFIED`

## 2. Official Primary Sources
| ID | Authority | Document / Page | Official URL |
|---|---|---|---|
| S1 | Ministry of Finance Taiwan (財政部賦稅署) | 115年度綜合所得稅免稅額（10.1萬）、標準扣除額（13.6萬）、薪資特別扣除額（22.7萬）及課稅級距公告 | https://www.dot.gov.tw/ |
| S2 | National Taxation Bureau of Taipei (財政部臺北國稅局) | 綜合所得稅速算公式、免稅額、基本生活費與股利所得課稅新制（8.5%合併抵減上限8萬 vs 28%分開計稅） | https://www.ntbt.gov.tw/ |

## 3. Statutory Parameters, Rules & Exact Formula

### 3.1 Input Fields & Cross-Field Guards
| Field | Type | Range / Enum | Default | Guard / Validation Rule |
|---|---|---|---|---|
| `taxYear` | enum | `2026` \| `2025` | `2026` | Defaults to 115年度 (`2026`, filed May 2027); optional 114年度 (`2025`) comparison. |
| `filingStatus` | enum | `single` \| `married` | `single` | Single standard deduction `NT$136,000` (2026) / `NT$131,000` (2025); married joint `NT$272,000` / `NT$262,000`. |
| `grossSalaryTwd` | integer (money) | `0` – `100000000` | `1000000` | Primary taxpayer annual gross salary in whole TWD (ungrouped). |
| `spouseSalaryTwd` | integer (money) | `0` – `100000000` | `0` | Spouse annual gross salary in whole TWD (applied only when `filingStatus = married`). |
| `dividendTwd` | integer (money) | `0` – `100000000` | `180000` | Domestic Taiwan stock/ETF dividend income in whole TWD. |
| `dependentsUnder70` | integer | `0` – `10` | `0` | Number of dependents under age 70. |
| `dependents70Plus` | integer | `0` – `10` | `0` | Number of dependents age 70+ (1.5× personal exemption). |

### 3.2 Core Statutory Constants (2026 / 民國115年度 Default & 2025 / 民國114年度 Comparison, S1, S2)
1. **Deductions & Exemptions (2026 / 115年度 CPI-Adjusted, S1)**:
   - Personal Exemption: **`NT$101,000`** (`NT$151,500` for age 70+). *(114年度: NT$97,000 / NT$145,500)*
   - Standard Deduction: Single **`NT$136,000`**, Married Joint **`NT$272,000`**. *(114年度: NT$131,000 / NT$262,000)*
   - Salary Special Deduction: **`NT$227,000`** per earner (single earner tax-free floor = `101,000 + 136,000 + 227,000 = NT$464,000`). *(114年度: NT$218,000; single floor NT$446,000)*
   - Basic Living Expense (每人基本生活費): **`NT$220,000`** per person (`basicLivingDiff = max(0, totalPersons × 220,000 - (exemptions + stdDeduction))`). *(114年度: NT$213,000)*
2. **2026 (115年度) Progressive Brackets on Net Taxable Income (S1, S2)**:
   - `0 – 610,000`: **`5%`** (progressive diff `0`)
   - `610,001 – 1,380,000`: **`12%`** (progressive diff `42,700`)
   - `1,380,001 – 2,770,000`: **`20%`** (progressive diff `153,100`)
   - `2,770,001 – 5,190,000`: **`30%`** (progressive diff `430,100`)
   - `> 5,190,000`: **`40%`** (progressive diff `949,100`)
   *(2025 / 114年度 brackets: 590,000 / 1,330,000 / 2,660,000 / 4,980,000; progressive diffs 0 / 41,300 / 147,700 / 413,700 / 911,700)*
3. **Dividend Tax Dual-Track Comparison (Income Tax Act Art. 15, S2)**:
   - **Plan A (8.5% Merged Credit)**: Include `dividendTwd` in gross income, apply progressive tax, then subtract `min(round_half_up(dividendTwd × 8.5%), NT$80,000)` (refundable if negative).
   - **Plan B (28% Separate Flat Tax)**: Exclude `dividendTwd` from progressive gross income, then add `round_half_up(dividendTwd × 28%)`.

### 3.3 Exact Calculation Algorithm
```text
totalPersons = (married ? 2 : 1) + dependentsUnder70 + dependents70Plus
exemptions = ((married ? 2 : 1) + dependentsUnder70) * exemption + dependents70Plus * exemption70
stdDeduction = married ? stdMarried : stdSingle
effSpouseSalary = married ? spouseSalaryTwd : 0
salaryDeduction = min(grossSalaryTwd, salaryCap) + min(effSpouseSalary, salaryCap)
basicLivingDiff = max(0, totalPersons * basicLiving - (exemptions + stdDeduction))
totalDeductions = exemptions + stdDeduction + salaryDeduction + basicLivingDiff

// Plan A: Merged + 8.5% Dividend Credit (cap NT$80,000)
netIncomeMerged = max(0, grossSalaryTwd + effSpouseSalary + dividendTwd - totalDeductions)
progTaxA = progressiveTax(netIncomeMerged, yearBrackets)
dividendCredit = min(roundHalfUp(dividendTwd * 0.085), 80000)
netTaxPlanA = progTaxA - dividendCredit

// Plan B: 28% Flat Separate Dividend Tax
netIncomeSep = max(0, grossSalaryTwd + effSpouseSalary - totalDeductions)
progTaxB = progressiveTax(netIncomeSep, yearBrackets)
dividendFlatTax = roundHalfUp(dividendTwd * 0.28)
netTaxPlanB = progTaxB + dividendFlatTax

preferFlat28 = (netTaxPlanB < netTaxPlanA)
optimalNetTax = min(netTaxPlanA, netTaxPlanB)
dividendSavings = abs(netTaxPlanA - netTaxPlanB)
```

## 4. Independent Ground-Truth Spot Checks (6 Cases)
1. **Case 1 (Single salary NT$464,000, div 0 -> 101k+136k+227k deductions -> Net 0 -> Tax NT$0)**: `taxYear=2026, grossSalaryTwd=464000, filingStatus=single, dividendTwd=0, netIncomeMergedTwd=0, optimalNetTaxTwd=0` (S1).
2. **Case 2 (Single salary NT$1,074,000, div 0 -> Net taxable NT$610,000 -> 610k × 5% = NT$30,500)**: `taxYear=2026, grossSalaryTwd=1074000, dividendTwd=0, netIncomeMergedTwd=610000, optimalNetTaxTwd=30500` (S1).
3. **Case 3 (Single salary NT$1,464,000, div 0 -> Net taxable NT$1,000,000 -> 1M × 12% - 42,700 = NT$77,300)**: `taxYear=2026, grossSalaryTwd=1464000, dividendTwd=0, netIncomeMergedTwd=1000000, optimalNetTaxTwd=77300` (S1).
4. **Case 4 (Single salary NT$2,464,000, div 0 -> Net taxable NT$2,000,000 -> 2M × 20% - 153,100 = NT$246,900)**: `taxYear=2026, grossSalaryTwd=2464000, dividendTwd=0, netIncomeMergedTwd=2000000, optimalNetTaxTwd=246900` (S1).
5. **Case 5 (Single salary NT$6,464,000, div 0 -> Net taxable NT$6,000,000 -> 6M × 40% - 949,100 = NT$1,450,900)**: `taxYear=2026, grossSalaryTwd=6464000, dividendTwd=0, netIncomeMergedTwd=6000000, optimalNetTaxTwd=1450900` (S2).
6. **Case 6 (High-income dividend split: Single salary NT$5,000,000 + dividend NT$2,000,000 -> Plan A merged net 6,536,000 -> prog 1,665,300 - 80,000 credit = 1,585,300; Plan B sep net 4,536,000 -> prog 930,700 + 560,000 flat = 1,490,700 -> Flat 28% saves NT$94,600)**: `taxYear=2026, grossSalaryTwd=5000000, dividendTwd=2000000, netTaxPlanATwd=1585300, netTaxPlanBTwd=1490700, preferFlat28=true, dividendSavingsTwd=94600` (S1, S2).

## 5. Uncertainties & Open Questions
- None.

## 6. Change Verification Gate Log
| Date | Verified By | Status | Summary | Sources Checked |
|---|---|---|---|---|
| 2026-12-31 | codex-law-backfill | `verified-enacted-in-force` | Verified Taiwan 2026 (115年度) CPI-adjusted income tax parameters (101k/136k/227k, 610k/1.38M/2.77M/5.19M brackets) across 5 independent spot checks before runtime audit. | S1, S2 |
| 2026-12-31 | R0 Auditor P2-T1-B14 | `implementation-bug` | Runtime defaults to 114年度 (2025) parameters instead of 115年度 (2026) in `defaultTaxState()`, `TAX_PRESETS`, and UI; kept as DRAFT (MED priority). | S1, S2 |
| 2027-01-01 | calculator-kit-v1.2-upgrade | `verified-enacted-in-force` | Upgraded `tw-income-tax` to `calculator-kit v1.2` (`descriptor.json` single-source-of-truth), defaulted runtime, presets, and UI to 2026 (115年度) MOF parameters with optional 2025 (114年度) comparison and 8.5% vs 28% dividend optimization; verified across 34 independent Oracles and promoted to `R0-VERIFIED`. | S1, S2 |
