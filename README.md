# Taiwan Income & Dividend Tax (`tw-income-tax`)

A 100% local, offline-ready Taiwan Comprehensive Income Tax & Dividend Optimizer for phones, tablets, and desktops (`data-region="TW"`).

## Features

- **8.5% Merged Credit vs. 28% Separate Flat Tax**: Side-by-side comparison of dividend credit (8.5%, capped at NT$80,000, refundable when exceeding tax payable) versus 28% separate flat tax.
- **114 & 115 Tax Year Constants**: Supports both 114 tax year (2025 income, filed May 2026) and 115 tax year (2026 income, filed May 2027) brackets, exemptions, standard deductions, salary caps, disability deductions, and basic living expenses.
- **Standard vs. Itemized Deductions**: Automatically selects the higher deduction and provides an optional itemized breakdown helper.
- **Basic Living Expense Difference**: Computes the Taxpayer Rights Protection Act basic living expense difference per filing plan, properly excluding the salary deduction from the comparison base.
- **Wealth Exclusion Rules (20% / 28%)**: Automatically enforces the statutory exclusion on Long-Term Care (NT$180,000/person) and Housing Rent (up to NT$180,000/household) when opting for 28% flat dividend tax or reaching the 20%+ bracket.
- **100% Local Privacy & Offline Single-File HTML**: Runs with zero runtime CDN calls and zero server uploads. Save `offline.html` via Ctrl+S, ⌘S, or **? → Download offline HTML**.

## Applicable Region & Languages

This is a **(A) Region-Restricted** tool designed specifically for Taiwan Individual Income Tax (`TW` / `data-region="TW"`). The UI supports Traditional Chinese (`zh-TW`) and English (`en`), with unsupported browser locales falling back to `en`.

## Disclaimer

For local reference and estimation only — not formal tax or legal advice. Always confirm final figures on the official Taiwan Ministry of Finance (財政部) e-filing system.

## Page views

On the official site, [GoatCounter](https://www.goatcounter.com/help/privacy) counts online page visits under the fixed path `/tw-income-tax/`. The request uses a fixed title and a random cache buster, excluding URL parameters, fragments, and user inputs. Local previews, offline launches, and downloaded files skip counting.

## Development

Use Node.js 22.15+ or 24+ and Git. Run from the project root:

```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```

## Author and license

I write under the pen name TaiOne, which sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.

[MIT License](LICENSE) · [Handoff](docs/HANDOFF.md)
