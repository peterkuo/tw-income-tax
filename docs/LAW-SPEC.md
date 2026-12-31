# LAW-SPEC: Taiwan 2026 (115年度) Comprehensive Individual Income Tax (`tw-income-tax`)

## 1. Metadata & Effective Window
- **App Slug**: `tw-income-tax`
- **Jurisdiction**: Taiwan (TW — Ministry of Finance / National Taxation Bureau)
- **Statute / Scheme**: Income Tax Act (所得稅法) — 2026 (民國115年度) CPI-Adjusted Exemption (NT$101,000), Standard Deduction (NT$136,000 / NT$272,000), Salary Deduction (NT$227,000), & Progressive Brackets (5%–40%)
- **Active Law Window**: `2026-01-01` to `2026-12-31`
- **Review Due (`reviewDue`)**: `2027-01-15`
- **Currency & Rounding**: TWD (NT$); exact integer NTD.
- **R0 Status**: `DRAFT`

## 2. Official Primary Sources
| ID | Authority | Document / Page | Official URL |
|---|---|---|---|
| S1 | Ministry of Finance Taiwan (財政部賦稅署) | 115年度綜合所得稅免稅額（10.1萬）、標準扣除額（13.6萬）、薪資特別扣除額（22.7萬）及課稅級距公告 | https://www.dot.gov.tw/ |
| S2 | National Taxation Bureau of Taipei (財政部臺北國稅局) | 綜合所得稅速算公式與免稅額規定 | https://www.ntbt.gov.tw/ |

## 3. Statutory Parameters, Rules & Exact Formula

### 3.1 Input Fields & Cross-Field Guards
| Field | Type | Range / Enum | Default | Guard / Validation Rule |
|---|---|---|---|---|
| `grossSalaryTwd` | integer | `>= 0` | `1000000` | Annual gross salary income in TWD. |
| `filingStatus` | enum | `single` \| `married` | `single` | Single standard deduction `NT$136,000`; married joint `NT$272,000`. |

### 3.2 Core Statutory Constants (2026 / 民國115年度, S1, S2)
1. **Deductions & Exemptions (2026 CPI-Adjusted, S1)**:
   - Personal Exemption: **`NT$101,000`** (`NT$151,500` for age 70+).
   - Standard Deduction: Single **`NT$136,000`**, Married Joint **`NT$272,000`**.
   - Salary Special Deduction: **`NT$227,000`** per earner (single earner tax-free floor = `101,000 + 136,000 + 227,000 = NT$464,000`).
2. **2026 Progressive Brackets on Net Taxable Income (S1, S2)**:
   - `0 – 610,000`: **`5%`** (progressive diff `0`)
   - `610,001 – 1,380,000`: **`12%`** (progressive diff `42,700`)
   - `1,380,001 – 2,770,000`: **`20%`** (progressive diff `153,100`)
   - `2,770,001 – 5,190,000`: **`30%`** (progressive diff `430,100`)
   - `> 5,190,000`: **`40%`** (progressive diff `949,100`)

### 3.3 Exact Calculation Algorithm
```text
netIncome = max(0, grossSalaryTwd - exemption - stdDeduction - min(grossSalaryTwd, 227000))
if netIncome <= 610000: tax = round0(netIncome * 0.05)
elif netIncome <= 1380000: tax = round0(netIncome * 0.12 - 42700)
elif netIncome <= 2770000: tax = round0(netIncome * 0.20 - 153100)
elif netIncome <= 5190000: tax = round0(netIncome * 0.30 - 430100)
else: tax = round0(netIncome * 0.40 - 949100)
```

## 4. Independent Ground-Truth Spot Checks (5 Cases)
1. **Case 1 (Single salary NT$464,000 -> 101k+136k+227k deductions -> Net 0 -> Tax NT$0)**: `grossSalaryTwd=464000, filingStatus=single, netIncome=0, taxTwd=0` (S1).
2. **Case 2 (Net taxable NT$610,000 -> 610k × 5% = NT$30,500)**: `netIncome=610000, taxTwd=30500` (S1).
3. **Case 3 (Net taxable NT$1,000,000 -> 1M × 12% - 42,700 = NT$77,300)**: `netIncome=1000000, taxTwd=77300` (S1).
4. **Case 4 (Net taxable NT$2,000,000 -> 2M × 20% - 153,100 = NT$246,900)**: `netIncome=2000000, taxTwd=246900` (S1).
5. **Case 5 (Net taxable NT$6,000,000 -> 6M × 40% - 949,100 = NT$1,450,900)**: `netIncome=6000000, taxTwd=1450900` (S2).

## 5. Uncertainties & Open Questions
- **Runtime OUTDATED_YEAR (MED)**: `tax-engine.js:38-66` (`TAX_YEARS['115']`) implements exact 2026 (115年度) constants (101k/136k/227k, 610k/1.38M/2.77M/5.19M brackets) passing all 5 spot checks when selected, but `defaultTaxState()`, `TAX_PRESETS`, `app.js:466`, and `index.html:125` default to `'114'` (97k/131k/218k/590k).

## 6. Change Verification Gate Log
| Date | Verified By | Status | Summary | Sources Checked |
|---|---|---|---|---|
| 2026-12-31 | codex-law-backfill | `verified-enacted-in-force` | Verified Taiwan 2026 (115年度) CPI-adjusted income tax parameters (101k/136k/227k, 610k/1.38M/2.77M/5.19M brackets) across 5 independent spot checks before runtime audit. | S1, S2 |
| 2026-12-31 | R0 Auditor P2-T1-B14 | `implementation-bug` | Runtime defaults to 114年度 (2025) parameters instead of 115年度 (2026) in `defaultTaxState()`, `TAX_PRESETS`, and UI; kept as DRAFT (MED priority). | S1, S2 |
