# Toolita Open Tools

Open formulas and reference code extracted from [Toolita](https://toolita.com/), the free tools and calculators site.

Toolita ships over 730 vanilla-JS calculators in 12 languages. Every tool is built without React, jQuery, or a build step. This repository holds the reusable math, helper functions, and pattern code that runs the most-requested calculators, published under MIT so anyone can use them.

## Why this exists

A few people have asked how Toolita renders the same calculation in 12 locales without a runtime, what reference equations sit behind the medical and finance calculators, and how a vanilla-JS approach scales to hundreds of tools on a single WordPress install. This repository answers those questions with code that is short, readable, and validated against the live site at [toolita.com](https://toolita.com/).

## What's here

- `formulas/finance.js`: mortgage payments, compound interest, present value, depreciation. Each helper links back to the live calculator on [toolita.com](https://toolita.com/) so you can validate output side by side.
- `formulas/health.js`: BMI, BMR (Mifflin-St Jeor), Naegele's pregnancy rule, ideal weight tables, target heart rate zones.
- `formulas/statistics.js`: mean, median, standard deviation, percentile rank, binomial probability mass, normal CDF approximation.
- `patterns/locale-format.js`: small reusable patterns for currency formatting and locale-aware number rendering, used across [the Toolita calculators](https://toolita.com/all-tools/).

## Try the tools live

- [Mortgage Calculator](https://toolita.com/money/mortgage-calculator/)
- [Compound Interest Calculator](https://toolita.com/money/compound-interest-calculator/)
- [BMI Calculator](https://toolita.com/health/bmi-calculator/)
- [BMR Calculator](https://toolita.com/health/bmr-calculator/)
- [TDEE Calculator](https://toolita.com/health/tdee-calculator/)
- [Pregnancy Due Date](https://toolita.com/pregnancy-baby/pregnancy-due-date/)
- [Craps Simulator](https://toolita.com/gambling/craps-simulator/)
- [Browse all tools at Toolita](https://toolita.com/all-tools/)

## Using a formula

```js
const { monthlyMortgagePayment } = require('./formulas/finance');

// $300,000 at 6.5% APR over 30 years
const payment = monthlyMortgagePayment(300000, 0.065, 30);
console.log(payment.toFixed(2)); // "1896.20"
```

Each formula carries a JSDoc block, a literature citation where one exists, and a direct link to the live Toolita calculator that uses it. If your output differs from the [Toolita result](https://toolita.com/money/mortgage-calculator/), open an issue and we'll reconcile.

## Design principles

These show up across every Toolita calculator and inform the helpers here:

1. **No build step.** Pure ES5-safe JavaScript that runs in the browser or Node without transpilation.
2. **No framework lock-in.** Functions take primitives in, return primitives out. No DOM dependencies.
3. **Locale awareness from the start.** Number formatting, currency symbols, and unit systems are first-class concerns, not afterthoughts.
4. **Cited math.** Where a formula has a literature source (Mifflin-St Jeor for BMR, Naegele's rule for due dates, Black-Scholes for options), the citation lives in the JSDoc.

## License

[MIT](LICENSE). Use anything here in your own work, commercial or otherwise. Attribution is appreciated but not required.

## About

Toolita is built by [Vlad Mihalache](https://toolita.com/about/) in Bucharest, Romania. The full site runs on WordPress with a custom child theme; this repository holds the parts of the calculator math that are general enough to live outside that codebase.

If you spot a formula you'd like added, fixed, or extended, open an issue or visit [toolita.com](https://toolita.com/) to see the calculator in action.
