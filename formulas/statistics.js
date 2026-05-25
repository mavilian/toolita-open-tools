/**
 * Open statistics formulas extracted from Toolita calculators.
 * MIT license. Live tools: https://toolita.com/all-tools/
 */

function mean(arr) {
  if (!arr.length) return 0;
  var sum = 0;
  for (var i = 0; i < arr.length; i++) sum += arr[i];
  return sum / arr.length;
}

function median(arr) {
  if (!arr.length) return 0;
  var s = arr.slice().sort(function(a, b){ return a - b; });
  var mid = Math.floor(s.length / 2);
  return s.length % 2 ? s[mid] : (s[mid - 1] + s[mid]) / 2;
}

/**
 * Sample standard deviation (n - 1 denominator).
 * Pass `population: true` to use n in the denominator instead.
 */
function stddev(arr, opts) {
  if (arr.length < 2) return 0;
  var m = mean(arr);
  var sumSq = 0;
  for (var i = 0; i < arr.length; i++) sumSq += (arr[i] - m) * (arr[i] - m);
  var denom = (opts && opts.population) ? arr.length : arr.length - 1;
  return Math.sqrt(sumSq / denom);
}

/**
 * Percentile rank (linear interpolation, NIST method).
 * @param {number[]} arr
 * @param {number} p - 0 to 100
 */
function percentile(arr, p) {
  if (!arr.length) return 0;
  var s = arr.slice().sort(function(a, b){ return a - b; });
  if (s.length === 1) return s[0];
  var rank = (p / 100) * (s.length - 1);
  var low = Math.floor(rank);
  var high = Math.ceil(rank);
  if (low === high) return s[low];
  return s[low] + (rank - low) * (s[high] - s[low]);
}

/**
 * Binomial probability mass function.
 * P(X = k | n trials, p success) = C(n,k) * p^k * (1-p)^(n-k)
 */
function binomialPMF(n, k, p) {
  if (k < 0 || k > n) return 0;
  var coef = 1;
  for (var i = 0; i < k; i++) coef = coef * (n - i) / (i + 1);
  return coef * Math.pow(p, k) * Math.pow(1 - p, n - k);
}

/**
 * Abramowitz & Stegun approximation of the standard normal CDF.
 * Accurate to ~7 decimal places. Used in confidence interval helpers.
 */
function normalCDF(z) {
  var t = 1 / (1 + 0.2316419 * Math.abs(z));
  var d = 0.3989423 * Math.exp(-z * z / 2);
  var p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
  return z > 0 ? 1 - p : p;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    mean: mean,
    median: median,
    stddev: stddev,
    percentile: percentile,
    binomialPMF: binomialPMF,
    normalCDF: normalCDF
  };
}
