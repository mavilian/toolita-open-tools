/**
 * Open finance formulas extracted from Toolita calculators.
 * MIT license. Live tools: https://toolita.com/all-tools/
 */

/**
 * Monthly mortgage payment using the standard amortization formula.
 *
 * P = L * c * (1 + c)^n / ((1 + c)^n - 1)
 *
 * @param {number} principal - Loan principal.
 * @param {number} annualRate - Annual interest rate as a decimal (0.065 for 6.5%).
 * @param {number} years - Loan term in years.
 * @returns {number} Monthly payment in the same currency as principal.
 *
 * Live tool: https://toolita.com/money/mortgage-calculator/
 */
function monthlyMortgagePayment(principal, annualRate, years) {
  var monthlyRate = annualRate / 12;
  var n = years * 12;
  if (monthlyRate === 0) return principal / n;
  var pow = Math.pow(1 + monthlyRate, n);
  return principal * monthlyRate * pow / (pow - 1);
}

/**
 * Future value of a series of monthly contributions plus a starting principal.
 *
 * Live tool: https://toolita.com/money/compound-interest-calculator/
 */
function compoundInterest(principal, annualRate, years, monthlyContribution) {
  var monthlyRate = annualRate / 12;
  var n = years * 12;
  var futurePrincipal = principal * Math.pow(1 + monthlyRate, n);
  if (monthlyRate === 0) return futurePrincipal + monthlyContribution * n;
  var futureContribs = monthlyContribution * (Math.pow(1 + monthlyRate, n) - 1) / monthlyRate;
  return futurePrincipal + futureContribs;
}

/**
 * Present value of a future amount discounted at a fixed rate.
 *
 * PV = FV / (1 + r)^n
 *
 * Live tool: https://toolita.com/all-tools/
 */
function presentValue(futureValue, discountRate, periods) {
  return futureValue / Math.pow(1 + discountRate, periods);
}

/**
 * Present value of an ordinary annuity (equal payments at end of each period).
 */
function annuityPresentValue(payment, rate, periods) {
  if (rate === 0) return payment * periods;
  return payment * (1 - Math.pow(1 + rate, -periods)) / rate;
}

/**
 * Straight-line depreciation per period.
 */
function straightLineDepreciation(cost, salvage, usefulLifeYears) {
  return (cost - salvage) / usefulLifeYears;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    monthlyMortgagePayment: monthlyMortgagePayment,
    compoundInterest: compoundInterest,
    presentValue: presentValue,
    annuityPresentValue: annuityPresentValue,
    straightLineDepreciation: straightLineDepreciation
  };
}
