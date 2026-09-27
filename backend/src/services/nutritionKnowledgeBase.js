// backend/src/services/nutritionKnowledgeBase.js
// Curated nutritional estimates & Ayurvedic properties for foods

const FOOD_DATABASE = [
  { keywords: ['chapati', 'roti', 'phulka'], name: 'Whole Wheat Chapati', unitCal: 104, protein: 3.5, carbs: 18, fat: 2, fiber: 2.5, dosha: 'Balances Vata & Pitta, in excess increases Kapha' },
  { keywords: ['dal', 'daal', 'lentil', 'moong', 'tadka', 'sambar'], name: 'Lentil Dal', unitCal: 145, protein: 9, carbs: 20, fat: 3.5, fiber: 6, dosha: 'Moong balances all 3 doshas; Toor/Chana may mildly elevate Vata if unspiced' },
  { keywords: ['rice', 'chawal', 'steamed rice', 'basmati'], name: 'Steamed Basmati Rice', unitCal: 180, protein: 3.8, carbs: 40, fat: 0.5, fiber: 1, dosha: 'Soothing for Pitta & Vata; sweet taste nourishes Ojas' },
  { keywords: ['curd', 'dahi', 'yogurt'], name: 'Fresh Curd / Dahi', unitCal: 98, protein: 5.5, carbs: 5, fat: 4, fiber: 0, dosha: 'Heavy and cooling initially, heating post-digestive; best taken with cumin or rock salt; avoid late at night in Ayurveda' },
  { keywords: ['banana', 'kela'], name: 'Banana', unitCal: 105, protein: 1.3, carbs: 27, fat: 0.3, fiber: 3, dosha: 'Sweet & grounding, balances Vata & Pitta, promotes tissue building' },
  { keywords: ['paneer', 'cottage cheese'], name: 'Fresh Paneer', unitCal: 220, protein: 14, carbs: 3, fat: 17, fiber: 0, dosha: 'Nourishing, increases Kapha, pacifies Vata & Pitta when cooked with warming spices' },
  { keywords: ['egg', 'eggs', 'omelette', 'boiled egg'], name: 'Eggs', unitCal: 155, protein: 13, carbs: 1.1, fat: 11, fiber: 0, dosha: 'Building, warm in potency, pacifies Vata' },
  { keywords: ['apple', 'seb'], name: 'Apple', unitCal: 95, protein: 0.5, carbs: 25, fat: 0.3, fiber: 4.4, dosha: 'Astringent & sweet, balances Pitta & Kapha; cook with cinnamon for Vata' },
  { keywords: ['sabzi', 'vegetable', 'bhindi', 'gobi', 'aloo', 'palak', 'spinach', 'mix veg'], name: 'Cooked Vegetable Sabzi', unitCal: 120, protein: 3, carbs: 14, fat: 5, fiber: 4.5, dosha: 'Provides Prana and essential minerals; spiced with turmeric and cumin aids Agni' },
  { keywords: ['salad', 'cucumber', 'kheera', 'tomato', 'carrot', 'gajar'], name: 'Fresh Garden Salad', unitCal: 45, protein: 1.5, carbs: 9, fat: 0.5, fiber: 3, dosha: 'Light and cooling, excellent for Pitta; recommend light ginger-lemon dressing for Vata' },
  { keywords: ['khichdi', 'kitchari'], name: 'Ayurvedic Moong Khichdi', unitCal: 210, protein: 8, carbs: 36, fat: 4, fiber: 5, dosha: 'Tridoshic, supreme cleansing and restorative meal for digestive fire (Agni)' },
  { keywords: ['idli', 'idlis'], name: 'Steamed Idli', unitCal: 65, protein: 2, carbs: 14, fat: 0.2, fiber: 1, dosha: 'Easily digestible fermented food, gentle on the stomach' },
  { keywords: ['dosa', 'dosai'], name: 'Plain Dosa', unitCal: 168, protein: 3.9, carbs: 29, fat: 3.7, fiber: 1.5, dosha: 'Warm, crispy, best paired with coconut chutney and piping hot sambar' },
  { keywords: ['poha', 'flattened rice'], name: 'Vegetable Poha', unitCal: 180, protein: 3.5, carbs: 32, fat: 4.5, fiber: 2.5, dosha: 'Light breakfast, easy on digestion, tempered with curry leaves and mustard seeds' },
  { keywords: ['upma', 'rava'], name: 'Rava Upma', unitCal: 195, protein: 4.5, carbs: 35, fat: 4, fiber: 2, dosha: 'Warm and grounding morning nourishment' },
  { keywords: ['chicken', 'murgh'], name: 'Grilled / Cooked Chicken', unitCal: 240, protein: 27, carbs: 2, fat: 12, fiber: 0, dosha: 'Nourishing, warming, builds Mamsa Dhatu (muscle tissue)' },
  { keywords: ['fish', 'machli'], name: 'Steamed / Pan Fish', unitCal: 190, protein: 24, carbs: 0, fat: 9, fiber: 0, dosha: 'Light protein rich in healthy fatty acids, pacifies Vata' },
  { keywords: ['oats', 'oatmeal', 'porridge'], name: 'Warm Oatmeal', unitCal: 160, protein: 5.5, carbs: 28, fat: 2.5, fiber: 4, dosha: 'Warm, soothing, unctuous fiber that grounds morning energy' },
  { keywords: ['tea', 'chai', 'masala chai'], name: 'Spiced Masala Chai', unitCal: 75, protein: 2, carbs: 10, fat: 2.5, fiber: 0, dosha: 'Warming spices (ginger, cardamom, cloves) stimulate digestive fire' },
  { keywords: ['milk', 'doodh', 'haldi doodh', 'golden milk'], name: 'Warm Golden Milk', unitCal: 140, protein: 6, carbs: 11, fat: 7, fiber: 0.5, dosha: 'Revered Rasayana, promotes sound sleep, reduces inflammation' },
  { keywords: ['nuts', 'almonds', 'badam', 'walnuts'], name: 'Soaked Nuts & Seeds', unitCal: 160, protein: 5, carbs: 5, fat: 14, fiber: 3, dosha: 'Soaked almonds nourish Majja Dhatu (nervous system) and support mental clarity' },
];

/**
 * Fallback parser and estimator when AI endpoint is not reachable
 */
function analyzeMealDeterministically(mealText = '', userProfile = {}) {
  const normalized = mealText.toLowerCase();
  const detected = [];
  let totalCal = 0;
  let totalProtein = 0;
  let totalCarbs = 0;
  let totalFat = 0;
  let totalFiber = 0;
  const doshaNotes = [];

  FOOD_DATABASE.forEach((item) => {
    const matched = item.keywords.some((kw) => {
      const regex = new RegExp(`\\b${kw}\\b`, 'i');
      return regex.test(normalized);
    });

    if (matched) {
      // Look for quantity multipliers like "2 chapatis", "3 idlis"
      let multiplier = 1;
      const numMatch = normalized.match(new RegExp(`(\\d+)\\s*(?:pieces?|nos?|bowls?|cups?|plates?)?\\s*(?:of\\s*)?${item.keywords[0]}`, 'i'));
      if (numMatch && numMatch[1]) {
        multiplier = Math.min(6, Math.max(1, parseInt(numMatch[1], 10)));
      }

      detected.push(`${multiplier > 1 ? multiplier + 'x ' : ''}${item.name}`);
      totalCal += Math.round(item.unitCal * multiplier);
      totalProtein += Math.round(item.protein * multiplier * 10) / 10;
      totalCarbs += Math.round(item.carbs * multiplier * 10) / 10;
      totalFat += Math.round(item.fat * multiplier * 10) / 10;
      totalFiber += Math.round(item.fiber * multiplier * 10) / 10;
      doshaNotes.push(item.dosha);
    }
  });

  // If no specific foods could be parsed from text, generate a reasonable wholesome estimate
  if (detected.length === 0) {
    detected.push('Wholesome Mixed Indian Meal');
    totalCal = 420;
    totalProtein = 14;
    totalCarbs = 62;
    totalFat = 12;
    totalFiber = 7;
    doshaNotes.push('Provides diverse tastes (Shad Rasa) supporting balanced digestive fire (Agni).');
  }

  // Assess meal balance
  let mealBalance = 'Moderately Balanced';
  const suggestions = [];
  const observations = [];

  if (totalProtein < 15) {
    suggestions.push('Consider adding a protein-rich companion like sprouted legumes (Moong), paneer, tofu, or dal to improve satiety.');
    observations.push('Protein content is on the lighter side for a primary meal.');
  } else {
    observations.push(`Good source of dietary protein (~${Math.round(totalProtein)}g) supporting muscle maintenance.`);
  }

  if (totalFiber >= 5) {
    observations.push(`Beneficial dietary fiber (~${Math.round(totalFiber)}g) supporting healthy gut microbiome and gut transit.`);
  } else {
    suggestions.push('Add fresh leafy greens, steamed seasonal vegetables, or a side salad to enhance dietary fiber.');
  }

  if (totalCarbs > 65 && totalProtein < 15) {
    mealBalance = 'Carbohydrate Dominant';
    suggestions.push('Balance your carbohydrate ratio by reducing refined grains and pairing with healthy fats or legumes.');
  } else if (totalProtein >= 15 && totalFiber >= 5) {
    mealBalance = 'Well-Balanced & Wholesome';
  }

  // User Profile Personalization
  const userDosha = userProfile.bodyType || userProfile.dosha || null;
  const healthGoals = userProfile.healthGoals || '';
  const personalizedRecommendations = [];

  if (userDosha) {
    if (userDosha.toLowerCase().includes('vata')) {
      personalizedRecommendations.push(`For your Vata constitution: Ensure food is warm, freshly cooked, with a touch of pure cow's Ghee to soothe dryness.`);
    } else if (userDosha.toLowerCase().includes('pitta')) {
      personalizedRecommendations.push(`For your Pitta constitution: Moderation with hot chilies and sour fermentations keeps internal heat (Pitta) pacified.`);
    } else if (userDosha.toLowerCase().includes('kapha')) {
      personalizedRecommendations.push(`For your Kapha constitution: Favor warming spices like black pepper, ginger, and cumin; minimize heavy oily portions.`);
    }
  }

  if (healthGoals.toLowerCase().includes('weight') || healthGoals.toLowerCase().includes('fat')) {
    personalizedRecommendations.push('Eat your largest meal during midday (Pitta time 12:00–14:00) when digestive fire is naturally strongest.');
  } else if (healthGoals.toLowerCase().includes('muscle') || healthGoals.toLowerCase().includes('fitness')) {
    personalizedRecommendations.push('Time adequate protein intake within 90 minutes of active exercise or yoga practice.');
  }

  if (personalizedRecommendations.length === 0) {
    personalizedRecommendations.push('Chew each morsel mindfully in a calm environment without digital distractions to optimize nutrient assimilation.');
  }

  return {
    foods: detected,
    calories: Math.round(totalCal),
    protein: Math.round(totalProtein),
    carbs: Math.round(totalCarbs),
    fat: Math.round(totalFat),
    fiber: Math.round(totalFiber),
    observations,
    mealBalance,
    suggestions,
    personalizedRecommendations,
    disclaimer: 'Nutritional figures are ESTIMATES based on standard ingredient composition models and visual/text cues. This is general educational wellness analysis, not clinical medical advice or diagnosis.',
  };
}

module.exports = {
  FOOD_DATABASE,
  analyzeMealDeterministically,
};
