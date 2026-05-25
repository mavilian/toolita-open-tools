/**
 * Open health formulas extracted from Toolita calculators.
 * MIT license. Live tools: https://toolita.com/all-tools/
 */

/**
 * Body Mass Index from metric inputs.
 * @param {number} kg - Weight in kilograms.
 * @param {number} cm - Height in centimeters.
 * @returns {number} BMI value.
 *
 * Live tool: https://toolita.com/health/bmi-calculator/
 */
function bmiMetric(kg, cm) {
  var m = cm / 100;
  return kg / (m * m);
}

/**
 * Body Mass Index from US/imperial inputs.
 */
function bmiUS(lb, inches) {
  return (lb / (inches * inches)) * 703;
}

/**
 * Mifflin-St Jeor basal metabolic rate.
 * Mifflin MD et al, Am J Clin Nutr 1990. Most accurate BMR equation in
 * clinical comparison studies for non-athletic adults.
 *
 * @param {number} kg - Weight in kilograms.
 * @param {number} cm - Height in centimeters.
 * @param {number} age - Age in years.
 * @param {'male'|'female'} sex
 * @returns {number} BMR in kcal/day.
 *
 * Live tool: https://toolita.com/health/bmr-calculator/
 */
function bmrMifflinStJeor(kg, cm, age, sex) {
  var base = 10 * kg + 6.25 * cm - 5 * age;
  return sex === 'male' ? base + 5 : base - 161;
}

/**
 * Total daily energy expenditure from BMR and activity multiplier.
 *
 * Activity multipliers:
 *   sedentary: 1.2 (little exercise)
 *   light: 1.375 (1-3 days/week)
 *   moderate: 1.55 (3-5 days/week)
 *   active: 1.725 (6-7 days/week)
 *   athlete: 1.9 (twice daily)
 *
 * Live tool: https://toolita.com/health/tdee-calculator/
 */
function tdee(bmr, activityMultiplier) {
  return bmr * activityMultiplier;
}

/**
 * Naegele's rule for due-date estimation from last menstrual period (LMP).
 * Assumes a 28-day cycle with ovulation on day 14.
 *
 * @param {Date|string|number} lmpDate
 * @returns {Date}
 *
 * Live tool: https://toolita.com/pregnancy-baby/pregnancy-due-date/
 */
function dueDateNaegele(lmpDate) {
  var d = new Date(lmpDate);
  d.setDate(d.getDate() + 280);
  return d;
}

/**
 * Karvonen target heart rate zone from resting HR and age.
 * Returns [low, high] in BPM for the given % of heart rate reserve.
 *
 * @example
 *   karvonenZone(70, 35, 0.7, 0.85)  // moderate aerobic, age 35
 */
function karvonenZone(restingHR, age, lowPct, highPct) {
  var maxHR = 220 - age;
  var reserve = maxHR - restingHR;
  return [
    Math.round(restingHR + reserve * lowPct),
    Math.round(restingHR + reserve * highPct)
  ];
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    bmiMetric: bmiMetric,
    bmiUS: bmiUS,
    bmrMifflinStJeor: bmrMifflinStJeor,
    tdee: tdee,
    dueDateNaegele: dueDateNaegele,
    karvonenZone: karvonenZone
  };
}
