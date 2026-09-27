// backend/src/utils/healthRiskRules.js
// Deterministic Health & Wellness Risk Assessment Scoring Engine

const WEIGHTS = {
  sleep: 0.18,
  nutrition: 0.18,
  activity: 0.16,
  stress: 0.16,
  hydration: 0.14,
  sedentary: 0.10,
  wellbeing: 0.08,
};

const SLEEP_SCORES = {
  'less-than-5': { score: 85, label: 'Less than 5 hours', description: 'Significant sleep deficit' },
  '5-6': { score: 55, label: '5–6 hours', description: 'Mild sleep deficit' },
  '6-7': { score: 30, label: '6–7 hours', description: 'Borderline adequate rest' },
  '7-9': { score: 10, label: '7–9 hours', description: 'Optimal restorative sleep' },
  'more-than-9': { score: 35, label: 'More than 9 hours', description: 'Potential sluggishness / hypersomnia' },
};

const ACTIVITY_SCORES = {
  'rarely': { score: 80, label: 'Rarely', description: 'High inactivity risk' },
  '1-2': { score: 50, label: '1–2 days/week', description: 'Light activity level' },
  '3-4': { score: 20, label: '3–4 days/week', description: 'Recommended regular exercise' },
  '5-plus': { score: 10, label: '5+ days/week', description: 'Highly active lifestyle' },
};

const HYDRATION_SCORES = {
  'less-than-1': { score: 85, label: 'Less than 1 L', description: 'Severe dehydration risk' },
  '1-2': { score: 45, label: '1–2 L', description: 'Sub-optimal hydration' },
  '2-3': { score: 15, label: '2–3 L', description: 'Healthy hydration balance' },
  'more-than-3': { score: 10, label: 'More than 3 L', description: 'Generous water intake' },
};

const SEDENTARY_SCORES = {
  'less-than-3': { score: 10, label: 'Less than 3 hours', description: 'High daily physical mobility' },
  '3-5': { score: 25, label: '3–5 hours', description: 'Balanced sedentary exposure' },
  '5-8': { score: 55, label: '5–8 hours', description: 'Prolonged daily sitting' },
  'more-than-8': { score: 85, label: 'More than 8 hours', description: 'High sedentary risk' },
};

const FRUIT_VEGGIE_SCORES = {
  'rarely': { score: 85, label: 'Rarely' },
  'sometimes': { score: 55, label: 'Sometimes' },
  'most-days': { score: 25, label: 'Most days' },
  'daily': { score: 10, label: 'Daily' },
};

const MEAL_REGULARITY_SCORES = {
  'very-irregular': { score: 85, label: 'Very irregular' },
  'somewhat-irregular': { score: 55, label: 'Somewhat irregular' },
  'mostly-regular': { score: 25, label: 'Mostly regular' },
  'very-regular': { score: 10, label: 'Very regular' },
};

const STRESS_SCORES = {
  'very-low': { score: 10, label: 'Very low', description: 'Calm and grounded state' },
  'low': { score: 20, label: 'Low', description: 'Manageable baseline stress' },
  'moderate': { score: 45, label: 'Moderate', description: 'Occasional lifestyle pressure' },
  'high': { score: 75, label: 'High', description: 'Elevated sustained stress' },
  'very-high': { score: 90, label: 'Very high', description: 'Severe chronic strain' },
};

const ENERGY_SCORES = {
  'very-low': { score: 85, label: 'Very low' },
  'low': { score: 65, label: 'Low' },
  'moderate': { score: 45, label: 'Moderate' },
  'good': { score: 20, label: 'Good' },
  'very-good': { score: 10, label: 'Very good' },
};

const URGENT_SYMPTOM_PATTERNS = [
  /\bchest\s+pain\b/i,
  /\bpressure\s+in\s+chest\b/i,
  /\bshortness\s+of\s+breath\b/i,
  /\bbreathing\s+difficulty\b/i,
  /\bloss\s+of\s+consciousness\b/i,
  /\bpassed\s+out\b/i,
  /\bfainting\b/i,
  /\bsudden\s+numbness\b/i,
  /\bparalysis\b/i,
  /\bslurred\s+speech\b/i,
  /\bcoughing\s+blood\b/i,
  /\bvomiting\s+blood\b/i,
  /\bsevere\s+abdominal\s+pain\b/i,
  /\bseizure\b/i,
  /\bsuicidal\b/i,
  /\bcrushing\s+pain\b/i,
];

function getConcernLevel(score) {
  if (score < 30) {
    return {
      level: 'Lower wellness concern',
      shortLabel: 'Lower Concern',
      badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-200',
      color: 'emerald',
      status: 'optimal',
    };
  }
  if (score < 60) {
    return {
      level: 'Moderate wellness concern',
      shortLabel: 'Moderate Concern',
      badgeClass: 'bg-amber-100 text-amber-800 border-amber-200',
      color: 'amber',
      status: 'moderate',
    };
  }
  return {
    level: 'Higher wellness concern',
    shortLabel: 'Higher Concern',
    badgeClass: 'bg-rose-100 text-rose-800 border-rose-200',
    color: 'rose',
    status: 'elevated',
  };
}

function calculateBMI(heightCm, weightKg) {
  if (!heightCm || !weightKg || heightCm <= 0 || weightKg <= 0) return null;
  const heightM = heightCm / 100;
  const bmi = weightKg / (heightM * heightM);
  return Number(bmi.toFixed(1));
}

function scanForUrgentSymptoms(text) {
  if (!text || typeof text !== 'string') return false;
  return URGENT_SYMPTOM_PATTERNS.some((pattern) => pattern.test(text));
}

/**
 * Deterministically computes category scores and overall wellness risk score
 */
function calculateHealthRiskAssessment(data) {
  const {
    age,
    height,
    weight,
    healthGoal = 'General Vitality & Balance',
    sleepHours = '7-9',
    exerciseFrequency = '3-4',
    waterIntake = '2-3',
    sedentaryHours = '3-5',
    fruitVeggieFrequency = 'most-days',
    mealRegularity = 'mostly-regular',
    stressLevel = 'moderate',
    energyLevel = 'good',
    healthConcerns = '',
    noConcerns = false,
  } = data;

  // 1. Category Calculations
  const sleepConfig = SLEEP_SCORES[sleepHours] || SLEEP_SCORES['7-9'];
  const activityConfig = ACTIVITY_SCORES[exerciseFrequency] || ACTIVITY_SCORES['3-4'];
  const hydrationConfig = HYDRATION_SCORES[waterIntake] || HYDRATION_SCORES['2-3'];
  const sedentaryConfig = SEDENTARY_SCORES[sedentaryHours] || SEDENTARY_SCORES['3-5'];

  const fvConfig = FRUIT_VEGGIE_SCORES[fruitVeggieFrequency] || FRUIT_VEGGIE_SCORES['most-days'];
  const mrConfig = MEAL_REGULARITY_SCORES[mealRegularity] || MEAL_REGULARITY_SCORES['mostly-regular'];
  const nutritionScore = Math.round(fvConfig.score * 0.5 + mrConfig.score * 0.5);

  const stressConfig = STRESS_SCORES[stressLevel] || STRESS_SCORES['moderate'];

  const energyConfig = ENERGY_SCORES[energyLevel] || ENERGY_SCORES['good'];
  const bmi = calculateBMI(Number(height), Number(weight));
  let bmiAdjustment = 0;
  let bmiCategory = 'Healthy range';

  if (bmi !== null) {
    if (bmi < 18.5) {
      bmiAdjustment = 8;
      bmiCategory = 'Underweight';
    } else if (bmi >= 25 && bmi < 30) {
      bmiAdjustment = 6;
      bmiCategory = 'Overweight range';
    } else if (bmi >= 30) {
      bmiAdjustment = 12;
      bmiCategory = 'Obesity range';
    }
  }

  const wellbeingScore = Math.min(100, Math.max(0, energyConfig.score + bmiAdjustment));

  // 2. Category Breakdown Object
  const categories = {
    sleep: {
      name: 'Sleep Quality & Duration',
      shortName: 'Sleep',
      score: sleepConfig.score,
      concern: getConcernLevel(sleepConfig.score),
      selectedOption: sleepConfig.label,
      description: sleepConfig.description,
      icon: '🌙',
    },
    activity: {
      name: 'Physical Activity',
      shortName: 'Activity',
      score: activityConfig.score,
      concern: getConcernLevel(activityConfig.score),
      selectedOption: activityConfig.label,
      description: activityConfig.description,
      icon: '🏃',
    },
    hydration: {
      name: 'Daily Hydration',
      shortName: 'Hydration',
      score: hydrationConfig.score,
      concern: getConcernLevel(hydrationConfig.score),
      selectedOption: hydrationConfig.label,
      description: hydrationConfig.description,
      icon: '💧',
    },
    nutrition: {
      name: 'Nutrition & Meal Rhythm',
      shortName: 'Nutrition',
      score: nutritionScore,
      concern: getConcernLevel(nutritionScore),
      selectedOption: `${fvConfig.label} fruits/veg, ${mrConfig.label} meals`,
      description: 'Dietary variety and digestive consistency',
      icon: '🥗',
    },
    stress: {
      name: 'Stress Level & Nervous Balance',
      shortName: 'Stress',
      score: stressConfig.score,
      concern: getConcernLevel(stressConfig.score),
      selectedOption: stressConfig.label,
      description: stressConfig.description,
      icon: '🧘',
    },
    sedentary: {
      name: 'Sedentary Behavior',
      shortName: 'Sedentary',
      score: sedentaryConfig.score,
      concern: getConcernLevel(sedentaryConfig.score),
      selectedOption: sedentaryConfig.label,
      description: sedentaryConfig.description,
      icon: '🪑',
    },
    wellbeing: {
      name: 'General Energy & Physical Vitality',
      shortName: 'General Wellbeing',
      score: wellbeingScore,
      concern: getConcernLevel(wellbeingScore),
      selectedOption: `${energyConfig.label} energy`,
      description: `Baseline vitality (${bmi ? `BMI: ${bmi}, ${bmiCategory}` : 'Self-reported energy'})`,
      icon: '⚡',
    },
  };

  // 3. Weighted Overall Score Calculation
  const weightedSum =
    categories.sleep.score * WEIGHTS.sleep +
    categories.nutrition.score * WEIGHTS.nutrition +
    categories.activity.score * WEIGHTS.activity +
    categories.stress.score * WEIGHTS.stress +
    categories.hydration.score * WEIGHTS.hydration +
    categories.sedentary.score * WEIGHTS.sedentary +
    categories.wellbeing.score * WEIGHTS.wellbeing;

  const overallScore = Math.min(100, Math.max(0, Math.round(weightedSum)));
  const overallConcern = getConcernLevel(overallScore);

  // 4. Safety scan on optional symptoms text
  const cleanConcerns = noConcerns ? '' : String(healthConcerns || '').trim();
  const hasUrgentSymptoms = scanForUrgentSymptoms(cleanConcerns);

  return {
    overallScore,
    overallConcern: overallConcern.level,
    concernSummary: overallConcern,
    categories,
    userMetrics: {
      age: Number(age) || null,
      height: Number(height) || null,
      weight: Number(weight) || null,
      bmi,
      bmiCategory,
      healthGoal,
      concernsText: cleanConcerns || 'No current concerns reported',
      hasUrgentSymptoms,
    },
    evaluatedAt: new Date().toISOString(),
  };
}

module.exports = {
  calculateHealthRiskAssessment,
  getConcernLevel,
  calculateBMI,
  scanForUrgentSymptoms,
  WEIGHTS,
};
