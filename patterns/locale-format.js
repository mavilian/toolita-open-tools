/**
 * Locale-aware number and currency formatters used across Toolita.
 * MIT license. Live tools: https://toolita.com/all-tools/
 *
 * Each Toolita tool runs in one of 12 site languages (en, ro, es, pt, it, pl,
 * de, fil, tr, hi, fr, ua) and renders numbers using the user's currency.
 * These helpers are the shared formatting layer.
 */

var LOCALE_BY_LANG = {
  en: 'en-US', ro: 'ro-RO', es: 'es-ES', pt: 'pt-BR', it: 'it-IT',
  pl: 'pl-PL', de: 'de-DE', fil: 'en-PH', tr: 'tr-TR', hi: 'en-IN',
  fr: 'fr-FR', ua: 'uk-UA'
};

var SYMBOL_BY_CCY = {
  USD: '$', EUR: '€', RON: 'lei', PLN: 'zł', GBP: '£',
  BRL: 'R$', PHP: '₱', TRY: '₺', UAH: '₴', INR: '₹',
  CHF: 'CHF', CAD: 'CA$'
};

// Currencies that prefix the symbol (USD: $5) vs suffix it (EUR: 5 €).
var PREFIX_CCY = {
  USD: true, EUR: false, RON: false, PLN: false, GBP: true,
  BRL: true, PHP: true, TRY: true, UAH: false, INR: true,
  CHF: false, CAD: true
};

function localeFor(lang) {
  return LOCALE_BY_LANG[lang] || 'en-US';
}

function formatCurrency(amount, lang, currency) {
  var loc = localeFor(lang);
  var sym = SYMBOL_BY_CCY[currency] || '$';
  var prefix = PREFIX_CCY[currency] !== false;
  var formatted = Math.round(amount).toLocaleString(loc);
  return prefix ? (sym + formatted) : (formatted + ' ' + sym);
}

function formatNumber(value, lang, options) {
  return value.toLocaleString(localeFor(lang), options || {});
}

function formatPercent(value, lang, fractionDigits) {
  return value.toLocaleString(localeFor(lang), {
    style: 'percent',
    minimumFractionDigits: fractionDigits || 0,
    maximumFractionDigits: fractionDigits || 0
  });
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    formatCurrency: formatCurrency,
    formatNumber: formatNumber,
    formatPercent: formatPercent,
    localeFor: localeFor,
    LOCALE_BY_LANG: LOCALE_BY_LANG,
    SYMBOL_BY_CCY: SYMBOL_BY_CCY
  };
}
