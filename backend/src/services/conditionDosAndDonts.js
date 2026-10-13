// backend/src/services/conditionDosAndDonts.js
// Clinically curated and Ayurvedic-aligned Do's and Don'ts for health conditions

const CONDITION_DOS_AND_DONTS = {
  'Sleep Difficulty': {
    what_to_do: [
      'Maintain a strict, consistent sleep and wake schedule every day, including weekends',
      'Drink warm milk infused with a pinch of nutmeg or cardamom 30 minutes before bedtime',
      'Practice 10-15 minutes of calming Pranayama (Bhramari or Nadi Shodhana) or Yoga Nidra in bed',
      'Keep your bedroom completely dark, quiet, and slightly cool (around 18-21°C)',
      'Apply warm sesame or Brahmi oil to the soles of your feet (Pada-abhyanga) before sleeping',
      'Wind down with screen-free relaxing activities like reading or gentle stretching 1 hour before sleep'
    ],
    what_not_to_do: [
      'Do NOT consume coffee, energy drinks, black tea, or nicotine after 2:00 PM',
      'Do NOT look at smartphones, tablets, TV, or laptop screens in bed or 45 minutes before sleep',
      'Avoid heavy, oily, or spicy late-night dinners within 3 hours of sleeping',
      'Do NOT stay lying in bed tossing and turning for more than 20 minutes; get up and do a quiet activity in dim light',
      'Avoid high-intensity workouts or strenuous cardio right before bedtime',
      'Do NOT rely on self-prescribed sleeping pills or alcohol as a sleep aid'
    ]
  },
  'Fatigue (Mild)': {
    what_to_do: [
      'Stay consistently hydrated with warm water or herbal teas (ginger, tulsi, lemon water)',
      'Consume nutrient-dense, easily digestible meals with soaked almonds, dates, and fresh seasonal fruits',
      'Incorporate gentle daily walking, Surya Namaskar, or light yoga to stimulate sluggish circulation',
      'Ensure 7 to 8 hours of uninterrupted restorative sleep every night',
      'Take 5-10 minute mindful breathing breaks throughout your working day',
      'Include traditional vitality-enhancing herbs like Ashwagandha or Amla under professional advice'
    ],
    what_not_to_do: [
      'Do NOT over-rely on repeated cups of strong caffeine or sugar-loaded energy drinks to push through tiredness',
      'Avoid skipping regular meals or replacing wholesome breakfast with fast food',
      'Do NOT lead a completely sedentary lifestyle; prolonged bed rest can worsen lethargy',
      'Avoid consuming cold, processed, or heavy deep-fried junk food that generates Ama (toxins)',
      'Do NOT ignore chronic unresolving fatigue lasting more than 3 weeks; get blood work done'
    ]
  },
  'Stress (Mild)': {
    what_to_do: [
      'Practice 15 minutes of daily mindfulness meditation, body scan, or guided relaxation',
      'Perform regular alternate nostril breathing (Nadi Shodhana) to calm an overactive nervous system',
      'Establish clear work-life boundaries and dedicate scheduled downtime each evening',
      'Spend at least 20 minutes outdoors daily connecting with nature and morning sunlight',
      'Sip warm calming teas like Chamomile, Tulsi, Brahmi, or Peppermint',
      'Engage in regular moderate physical exercise to release natural endorphins'
    ],
    what_not_to_do: [
      'Do NOT suppress negative emotions, panic, or overwhelm in isolation; speak with loved ones or a counselor',
      'Avoid excessive consumption of stimulants like high-dose caffeine, nicotine, or energy beverages',
      'Do NOT skip meals or engage in erratic eating habits during stressful periods',
      'Avoid revenge bedtime procrastination (late-night scrolling on social media)',
      'Do NOT self-medicate with over-the-counter sedatives, alcohol, or unverified supplements'
    ]
  },
  'Indigestion': {
    what_to_do: [
      'Sip a cup of warm ginger, cumin, and fennel seed tea 15 minutes before or after meals',
      'Sit comfortably in Vajrasana (Thunderbolt Pose) for 10-15 minutes after eating to support digestion',
      'Chew each mouthful thoroughly and eat your meals in a calm, seated, undistracted environment',
      'Leave at least one-third of your stomach capacity empty for proper digestive churning',
      'Maintain at least a 3-hour interval between dinner and going to bed',
      'Drink warm or room-temperature water throughout the day to kindle digestive fire (Agni)'
    ],
    what_not_to_do: [
      'Do NOT drink large amounts of ice-cold water or chilled sodas during or immediately after meals',
      'Avoid sleeping or lying down immediately after consuming food (Divasvapna)',
      'Do NOT consume heavy, deep-fried, reheated leftovers, or overly oily fast foods',
      'Avoid eating when you are not genuinely hungry or eating out of boredom/stress',
      'Do NOT suppress natural digestive urges such as burping or passing gas'
    ]
  },
  'Mild Headache': {
    what_to_do: [
      'Rest in a quiet, dimly lit, well-ventilated room with eyes closed',
      'Drink a large glass of warm water or electrolyte-rich water to rule out dehydration',
      'Apply a warm or cool compress to the forehead and back of the neck depending on comfort',
      'Gently massage temples, scalp, and neck with warm sesame or peppermint/eucalyptus oil',
      'Take regular breaks from computer and phone screens every 20 minutes (the 20-20-20 rule)',
      'Practice gentle neck rotations and shoulder rolls to release upper-body muscle tension'
    ],
    what_not_to_do: [
      'Do NOT stare at glaring computer screens, fluorescent lights, or smartphone displays without eye protection',
      'Avoid skipping scheduled meals or allowing blood sugar levels to plunge',
      'Do NOT consume known headache triggers such as aged cheese, monosodium glutamate, or excess coffee',
      'Avoid taking frequent OTC pain relievers (NSAIDs) without clinical advice, which can trigger rebound headaches',
      'Do NOT ignore a sudden, explosive "thunderclap" headache, neck stiffness, or vision loss; seek ER care'
    ]
  },
  'Cough (Dry)': {
    what_to_do: [
      'Sip warm water mixed with a spoonful of raw honey and a pinch of black pepper or ginger juice',
      'Inhale soothing steam infused with a drop of eucalyptus oil or mint leaves twice daily',
      'Keep your throat constantly lubricated by sipping warm herbal teas (Tulsi, Mulethi/Licorice)',
      'Use an indoor room humidifier or keep a bowl of warm water in the room to maintain moisture',
      'Gargle with lukewarm salt water morning and evening to reduce throat irritation and tickling',
      'Rest your voice and avoid speaking loudly or for extended durations'
    ],
    what_not_to_do: [
      'Do NOT consume cold, refrigerated drinks, ice cream, or chilled foods',
      'Avoid exposure to active or passive cigarette smoke, vehicular exhaust, and chemical dust',
      'Do NOT eat dry, crumbly, excessively spicy, or deep-fried foods that trigger violent coughing fits',
      'Avoid sleeping directly in front of an air conditioner or fan blowing cold air on your face',
      'Do NOT ignore a persistent cough lasting more than 2-3 weeks, or coughing up blood/colored phlegm'
    ]
  },
  'Bloating': {
    what_to_do: [
      'Sip warm water boiled with carom seeds (Ajwain), cumin, and a pinch of Hing (Asafoetida)',
      'Take a gentle 15-minute walk after lunch and dinner to stimulate intestinal motility',
      'Eat small, frequent, warm meals rather than large, heavy, infrequent feasts',
      'Chew slowly with your mouth closed to prevent swallowing excess air (aerophagia)',
      'Practice gentle abdominal twists like Ardha Matsyendrasana and Pavanamuktasana (Wind-relieving pose)',
      'Apply a warm compress or hot water bottle over the abdomen for soothing relief'
    ],
    what_not_to_do: [
      'Do NOT drink carbonated beverages, fizzy sodas, or sparkling water',
      'Avoid chewing gum, drinking through straws, or eating hastily while speaking',
      'Do NOT consume raw cruciferous vegetables (raw cabbage, broccoli, cauliflower) or unsoaked beans in large quantities',
      'Avoid heavy dairy, artificial sweeteners (sorbitol, mannitol), and greasy fast foods',
      'Do NOT wear excessively tight waistbands or belts that constrict abdominal organs'
    ]
  },
  'Mild Joint Pain': {
    what_to_do: [
      'Apply warm herbal oils (such as Mahanarayan Taila, Nirgundi, or sesame oil) gently over affected joints',
      'Use a warm heating pad or warm water compress for 15-20 minutes to relieve morning stiffness',
      'Perform gentle non-weight bearing range-of-motion exercises like swimming or gentle yoga',
      'Include anti-inflammatory culinary spices: turmeric with black pepper, fresh ginger, and garlic',
      'Maintain an optimal body weight to minimize excess pressure on knees, hips, and ankles',
      'Wear supportive footwear with cushioned soles during daily walking'
    ],
    what_not_to_do: [
      'Do NOT engage in high-impact jumping, sudden twisting, or heavy lifting during joint flare-ups',
      'Avoid prolonged sitting or standing in one static posture for longer than 45 minutes',
      'Do NOT consume cold, sour, fermented, or deeply inflammatory foods in excess',
      'Avoid exposing inflamed joints to cold drafts or damp air without protective warm clothing',
      'Do NOT ignore red, hot, swollen joints with fever; seek urgent medical evaluation for septic arthritis'
    ]
  },
  'Constipation': {
    what_to_do: [
      'Drink 1-2 glasses of warm water first thing in the morning on an empty stomach (Ushapan)',
      'Gradually increase dietary fiber by eating soaked prunes, figs, papaya, oats, and leafy greens',
      'Take 1 teaspoon of Triphala powder with warm water at bedtime under practitioner guidance',
      'Engage in 30 minutes of daily physical exercise to stimulate natural peristalsis',
      'Use a small footstool while sitting on the toilet to elevate knees into a natural squatting angle',
      'Include a small spoonful of pure A2 cow ghee or flaxseed oil in warm food to lubricate intestines'
    ],
    what_not_to_do: [
      'Do NOT suppress or delay the natural urge to have a bowel movement (Vega-dharana)',
      'Avoid dry, stale, processed, and refined flour (Maida) foods such as white bread, pastries, and biscuits',
      'Do NOT consume excessive astringent or dehydrating drinks like strong black tea or alcohol',
      'Avoid relying long-term on aggressive stimulant chemical laxatives without medical guidance',
      'Do NOT strain excessively on the toilet, which can provoke or worsen hemorrhoids (piles)'
    ]
  },
  'Acid Reflux / Heartburn': {
    what_to_do: [
      'Eat smaller, frequent meals and avoid filling your stomach to complete fullness',
      'Elevate the head of your bed by 6 inches or use a wedge pillow to prevent nocturnal acid backflow',
      'Sip cool coconut water, licorice tea, or coriander seed infusion between meals to soothe Pitta',
      'Allow at least 3 hours between your evening meal and lying down or going to sleep',
      'Wear loose-fitting, comfortable clothing around the abdomen and waist',
      'Include cooling foods like ripe bananas, sweet apples, melon, and cucumber in moderation'
    ],
    what_not_to_do: [
      'Do NOT lie down or take a nap right after eating meals',
      'Avoid citrus fruits, raw tomatoes, vinegar, chocolate, peppermint, and extremely hot chilies',
      'Do NOT drink coffee, alcohol, carbonated soda, or energy drinks on an empty stomach',
      'Avoid deep-fried snacks, fatty meats, and heavy creamy sauces that delay gastric emptying',
      'Do NOT smoke or use tobacco products, which relax the lower esophageal sphincter (LES)'
    ]
  },
  'Common Cold': {
    what_to_do: [
      'Drink plenty of warm fluids including ginger-tulsi tea, clear vegetable broth, and warm water',
      'Perform steam inhalation with a drop of eucalyptus oil or carom seeds twice daily',
      'Gargle with warm salt water and a pinch of turmeric 2-3 times daily to soothe throat irritation',
      'Get ample physical bed rest to allow your immune system to fight off the viral infection',
      'Consume light, freshly cooked, warm foods such as Moong dal Khichdi with a dash of black pepper',
      'Use saline nasal drops or a Neti pot with sterile warm saline to clear clogged nasal passages'
    ],
    what_not_to_do: [
      'Do NOT consume cold, chilled beverages, ice water, curd (yogurt) at night, or heavy dairy',
      'Avoid overexerting yourself with heavy workouts, gym training, or long travels during the active phase',
      'Do NOT demand or take antibiotics for an uncomplicated viral cold without a doctor prescription',
      'Avoid exposing yourself to sudden temperature extremes or blowing air conditioners directly',
      'Do NOT touch your eyes, nose, or mouth without washing hands to prevent spreading virus'
    ]
  },
  'Allergic Rhinitis': {
    what_to_do: [
      'Rinse nasal passages gently with isotonic sterile saline spray or Neti wash daily',
      'Keep windows closed during high pollen count hours (early morning and windy days)',
      'Take 1 teaspoon of pure turmeric with warm water or golden milk to stabilize mast cells',
      'Wash bed linen weekly in hot water and use dust mite-proof pillow and mattress covers',
      'Sip warm water and herbal teas infused with Tulsi, Ginger, and Pippali (long pepper)',
      'Shower and change clothes after returning from outdoor grassy or dusty environments'
    ],
    what_not_to_do: [
      'Do NOT rub itchy eyes or aggressively blow your nose, which aggravates nasal mucosal swelling',
      'Avoid exposure to active cigarette smoke, incense smoke, strong chemical perfumes, and aerosol sprays',
      'Do NOT consume cold, mucus-forming foods like ice cream, refrigerated milkshakes, and heavy sweets',
      'Avoid keeping fuzzy dust-collecting carpets or stuffed toys near your sleeping bed',
      'Do NOT self-medicate with over-the-counter decongestant nasal sprays for more than 3-5 days (rebound congestion)'
    ]
  },
  'Sore Throat (Mild)': {
    what_to_do: [
      'Gargle thoroughly with warm water mixed with half a teaspoon of salt and a pinch of turmeric every 3 hours',
      'Sip warm licorice (Mulethi) tea or suck on a small piece of clove or cardamom',
      'Stay well-hydrated with warm water, clear broths, and ginger-honey infusions',
      'Rest your voice and speak in quiet, normal tones without straining or whispering',
      'Use a warm mist room humidifier to keep surrounding air moist and comfortable',
      'Consume soft, smooth, non-irritating foods like pureed soups, oatmeal, and lukewarm khichdi'
    ],
    what_not_to_do: [
      'Do NOT consume cold drinks, iced water, popsicles, or sour acidic fruit juices (lemon, orange)',
      'Avoid smoking, vaping, or staying in smoky, dusty, or chemical-laden environments',
      'Do NOT shout, whisper loudly, or attempt to clear your throat forcefully and repeatedly',
      'Avoid coarse, crunchy, dry snacks (chips, crackers, raw toast) that scratch inflamed pharynx',
      'Do NOT ignore a sore throat accompanied by inability to swallow saliva, high fever, or breathing difficulty'
    ]
  },
  'Acne (Mild)': {
    what_to_do: [
      'Wash your face twice daily with a gentle, non-comedogenic, pH-balanced cleanser',
      'Drink 8-10 glasses of water daily to support natural skin detoxification and hydration',
      'Include Pitta-pacifying cooling foods: cucumber, coriander, mint, green leafy vegetables, and Amla',
      'Change your pillowcase at least twice a week and clean your smartphone screen regularly',
      'Apply pure aloe vera gel or a gentle neem/sandalwood paste as a soothing spot treatment',
      'Use oil-free, non-comedogenic sunscreen when going outside in the sun'
    ],
    what_not_to_do: [
      'Do NOT pop, squeeze, or pick at pimples, which introduces secondary bacteria and causes permanent scars',
      'Avoid heavy, comedogenic makeup, thick petroleum-based facial oils, or pore-clogging creams',
      'Do NOT scrub your face aggressively with abrasive brushes or harsh exfoliating beads',
      'Avoid excessive consumption of deep-fried fast foods, refined sugars, and high-glycemic dairy shakes',
      'Do NOT touch your face frequently with unwashed hands throughout the day'
    ]
  },
  'Back Discomfort (Mild)': {
    what_to_do: [
      'Maintain ergonomic spinal posture when sitting; use a lumbar support cushion',
      'Apply warm sesame, Mahanarayan, or castor oil followed by a warm heating pad for 15-20 minutes',
      'Perform gentle back-strengthening yoga: Cat-Cow pose (Marjaryasana-Bitilasana) and Bhujangasana',
      'Take a 2-minute walking or stretching break every 30 to 45 minutes of desk work',
      'Sleep on a medium-firm supportive mattress, using a pillow between knees if sleeping on your side',
      'Engage in gentle core-strengthening exercises to support the lumbar spine'
    ],
    what_not_to_do: [
      'Do NOT bend from the waist with straight legs when lifting objects; always bend your knees and keep load close',
      'Avoid slouching or sitting in soft, saggy sofas for hours at a time',
      'Do NOT remain strictly bedridden for days; gentle walking aids spinal disc recovery far better',
      'Avoid high-impact jarring activities, sudden torso twists, or heavy deadlifts during acute discomfort',
      'Do NOT ignore back pain that shoots down the leg, causes numbness/tingling, or bowel/bladder changes'
    ]
  },
  'Muscle Soreness': {
    what_to_do: [
      'Allow affected muscle groups 24-48 hours of active recovery before repeating intense exercise',
      'Perform gentle full-body stretching and light walking to enhance lymphatic clearance',
      'Massage the sore areas gently with warm sesame oil, Bala Taila, or wintergreen/arnica gel',
      'Take a warm Epsom salt bath to relax contracted muscle fibers and replenish magnesium',
      'Consume adequate protein, anti-inflammatory turmeric milk, and plenty of electrolyte-rich fluids',
      'Prioritize 8 hours of sleep, during which human growth hormone and tissue repair peak'
    ],
    what_not_to_do: [
      'Do NOT push through sharp, intense muscular pain or force heavy weightlifting on exhausted muscles',
      'Avoid completely dehydrating yourself during and after workouts',
      'Do NOT skip warm-up before exercise or cool-down stretching after your workout session',
      'Avoid consuming excess alcohol, which impairs protein synthesis and muscular recovery',
      'Do NOT ignore dark tea-colored urine, extreme swelling, or muscle weakness (signs of rhabdomyolysis)'
    ]
  },
  'Dry Skin': {
    what_to_do: [
      'Perform Abhyanga (warm oil massage) with sesame, coconut, or almond oil 15 minutes before bathing',
      'Apply a rich, fragrance-free ceramide or herbal moisturizer within 3 minutes of stepping out of the shower',
      'Take short, lukewarm showers rather than long, steaming-hot baths',
      'Use a gentle, soap-free hydrating cleanser instead of harsh alkaline bar soaps',
      'Use an indoor humidifier to maintain air moisture during dry, winter, or air-conditioned seasons',
      'Eat healthy unctuous fats: ghee, soaked almonds, walnuts, flaxseeds, and avocados'
    ],
    what_not_to_do: [
      'Do NOT bathe in scalding hot water, which strips natural sebum and protective skin barrier lipids',
      'Avoid heavily perfumed body washes, antibacterial astringents, and alcohol-based toners',
      'Do NOT vigorously rub skin with coarse towels; gently pat skin dry instead',
      'Avoid wearing itchy, synthetic, or non-breathable fabrics directly against dry, cracked skin',
      'Do NOT scratch dry, itchy patches with fingernails; apply a cooling coconut or aloe vera layer instead'
    ]
  },
  'Hypertension (Educational Supportive)': {
    what_to_do: [
      'Consume a diet rich in potassium, magnesium, and fiber (DASH dietary pattern): vegetables, fruits, whole grains',
      'Engage in 30 minutes of moderate aerobic activity like brisk walking at least 5 days a week',
      'Practice deep diaphragmatic breathing and Savasana twice daily to activate the parasympathetic system',
      'Include garlic, hibiscus tea, and Amla in your daily wellness regimen under doctor supervision',
      'Keep a home blood pressure log and check your readings at consistent times of day',
      'Consult your primary care physician regularly and strictly adhere to prescribed antihypertensives'
    ],
    what_not_to_do: [
      'Do NOT consume excess dietary sodium; limit table salt, processed foods, pickles, and canned soups',
      'Avoid smoking, tobacco chewing, and heavy alcohol intake, which directly constrict arterial vessels',
      'Do NOT abruptly discontinue or alter your doctor-prescribed blood pressure medications on your own',
      'Avoid chronic unmanaged high stress and anger outbursts; practice emotional grounding',
      'Do NOT ignore severe headaches, chest discomfort, blurry vision, or shortness of breath (hypertensive crisis)'
    ]
  },
  'Type 2 Diabetes (Educational Supportive)': {
    what_to_do: [
      'Follow a low-glycemic, high-fiber dietary plan with whole grains (barley, oats), legumes, and green vegetables',
      'Take a brisk 15-minute walk immediately following meals to improve insulin sensitivity and glucose clearance',
      'Include traditional metabolic herbs like Fenugreek (Methi seeds), Karela (bitter gourd), and Cinnamon under medical advice',
      'Monitor blood glucose levels as advised by your healthcare professional and keep a structured record',
      'Inspect your feet daily for any minor cuts, blisters, or calluses to prevent diabetic complications',
      'Maintain a consistent eating schedule and stay well-hydrated throughout the day'
    ],
    what_not_to_do: [
      'Do NOT consume refined sugars, sugary beverages, sweets, fruit juices, or processed carbohydrates',
      'Avoid prolonged sedentary intervals; stand and stretch every 30 minutes',
      'Do NOT skip meals, which can precipitate erratic blood sugar swings or hypoglycemia with medication',
      'Avoid walking barefoot outdoors or wearing ill-fitting shoes that cause blisters',
      'Do NOT change your insulin or oral hypoglycemic dosages without consulting your endocrinologist'
    ]
  },
  'Obesity (Supportive Context)': {
    what_to_do: [
      'Consume light, freshly cooked, warm meals (Laghu Ahara) with a high proportion of seasonal vegetables',
      'Sip warm water boiled with ginger or a pinch of black pepper throughout the day to boost metabolic rate',
      'Practice regular cardiovascular exercises like brisk walking, cycling, or active Surya Namaskar daily',
      'Ensure dinner is the lightest meal of the day and finished at least 3 hours before bedtime',
      'Include traditional metabolism-kindling herbs like Guggulu, Triphala, and Trikatu under clinical supervision',
      'Practice mindful eating: chew thoroughly, eat without screen distractions, and stop when 75% full'
    ],
    what_not_to_do: [
      'Do NOT consume sugary sodas, packaged fruit juices, desserts, pastries, and fried fast food snacks',
      'Avoid daytime sleeping (Divasvapna), which strongly aggravates Kapha and slows down resting metabolism',
      'Do NOT indulge in late-night binge snacking while watching television or working late',
      'Avoid crash dieting or extreme starvation, which slows down thyroid function and metabolic rate',
      'Do NOT consume cold, heavy, creamy, cheese-laden, or processed foods regularly'
    ]
  }
};

/**
 * Get curated or synthesized What To Do & What NOT To Do guidelines for any condition
 * @param {string} conditionName
 * @param {string} category
 * @param {Object} details
 * @returns {{ what_to_do: string[], what_not_to_do: string[] }}
 */
function getConditionDosAndDonts(conditionName, category = '', details = {}) {
  // 1. Direct match in curated dictionary
  if (conditionName && CONDITION_DOS_AND_DONTS[conditionName]) {
    return CONDITION_DOS_AND_DONTS[conditionName];
  }

  // Case-insensitive / partial match
  const normalized = (conditionName || '').toLowerCase();
  for (const [key, value] of Object.entries(CONDITION_DOS_AND_DONTS)) {
    if (normalized.includes(key.toLowerCase()) || key.toLowerCase().includes(normalized)) {
      return value;
    }
  }

  // 2. Synthesize from existing details if available
  const what_to_do = [];
  const what_not_to_do = [];

  // Do's synthesis
  if (details.ayurvedic_home_remedies && typeof details.ayurvedic_home_remedies === 'string') {
    what_to_do.push(`Home care: ${details.ayurvedic_home_remedies}`);
  }
  if (details.foods_to_consider || details.recommended_diet) {
    what_to_do.push(`Dietary support: Favor wholesome foods such as ${details.foods_to_consider || details.recommended_diet}`);
  }
  if (details.lifestyle_recommendations) {
    what_to_do.push(`Daily routine: ${details.lifestyle_recommendations}`);
  }
  if (details.yoga_pranayama) {
    what_to_do.push(`Yoga & breathwork: Practice gentle restorative postures like ${details.yoga_pranayama}`);
  }
  if (details.supportive_care) {
    what_to_do.push(`Clinical care: ${details.supportive_care}`);
  }

  // Ensure at least 4-5 high-quality Do's
  if (what_to_do.length < 4) {
    what_to_do.push('Maintain generous hydration with warm water, herbal teas, or room-temperature fluids throughout the day');
    what_to_do.push('Prioritize 7-8 hours of sound, consistent, uninterrupted sleep to support the body\'s natural healing mechanisms');
    what_to_do.push('Track your symptoms daily and note any specific food, emotional, or environmental triggers');
    what_to_do.push('Consult a licensed physician or certified Ayurvedic practitioner for comprehensive clinical evaluation');
  }

  // Don'ts synthesis
  if (details.foods_to_limit) {
    what_not_to_do.push(`Dietary restriction: Strictly avoid ${details.foods_to_limit}`);
  }
  if (details.medicine_precautions) {
    what_not_to_do.push(`Medication warning: ${details.medicine_precautions}`);
  }
  what_not_to_do.push('Do NOT consume refrigerated, ice-cold drinks, highly processed snacks, or deep-fried foods during discomfort');
  what_not_to_do.push('Avoid suppressing natural physiological urges (Vega-dharana) like urination, bowel movements, or yawning');
  what_not_to_do.push('Do NOT self-medicate with high-dose unverified pharmaceuticals or unguided herbal combinations');
  what_not_to_do.push('Avoid sudden intense physical overexertion or heavy emotional stress during symptom flare-ups');
  if (details.red_flag_symptoms) {
    what_not_to_do.push(`Safety warning: Do NOT ignore red flag symptoms such as ${details.red_flag_symptoms}`);
  }

  return {
    what_to_do: what_to_do.slice(0, 6),
    what_not_to_do: what_not_to_do.slice(0, 6)
  };
}

module.exports = {
  CONDITION_DOS_AND_DONTS,
  getConditionDosAndDonts,
};
