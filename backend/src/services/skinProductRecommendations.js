// backend/src/services/skinProductRecommendations.js
// Curated OTC and prescription-grade skincare product recommendations
// indexed by predicted condition or active ingredient category.

const CONDITION_PRODUCT_MAP = {
  'acne': [
    { name: 'Salicylic Acid Face Wash (2%)', type: 'Cleanser', key_ingredient: 'Salicylic Acid (BHA)', benefit: 'Unclogs pores, reduces blackheads & whiteheads', otc: true, usage_tip: 'Use twice daily. Rinse thoroughly. Avoid contact with eyes.', emoji: '??' },
    { name: 'Niacinamide 10% + Zinc 1% Serum', type: 'Serum', key_ingredient: 'Niacinamide + Zinc PCA', benefit: 'Controls excess sebum, minimizes enlarged pores, reduces redness', otc: true, usage_tip: 'Apply on clean skin morning and night before moisturizer.', emoji: '??' },
    { name: 'Benzoyl Peroxide 2.5% Spot Gel', type: 'Spot Treatment', key_ingredient: 'Benzoyl Peroxide', benefit: 'Kills acne-causing bacteria, reduces active breakouts', otc: true, usage_tip: 'Apply only on pimples at night. May cause mild dryness.', emoji: '??' },
    { name: 'Adapalene 0.1% Gel (Differin)', type: 'Topical', key_ingredient: 'Adapalene (Retinoid)', benefit: 'Prevents new breakouts, speeds cell turnover, clears congestion', otc: true, usage_tip: 'Apply pea-sized amount to entire face at night. Use SPF daily.', emoji: '?' },
    { name: 'Oil-Free Lightweight SPF 50 Gel', type: 'SPF', key_ingredient: 'Zinc Oxide / Chemical Filters', benefit: 'Prevents UV-triggered pigmentation & acne scars darkening', otc: true, usage_tip: 'Apply as last step every morning. Reapply every 2-3 hrs outdoors.', emoji: '??' },
    { name: 'Non-Comedogenic Oil-Free Moisturizer', type: 'Moisturizer', key_ingredient: 'Hyaluronic Acid + Ceramides', benefit: 'Maintains hydration without clogging pores or triggering breakouts', otc: true, usage_tip: 'Use twice daily after serum application.', emoji: '??' },
  ],
  'pigmentation': [
    { name: 'Vitamin C + E + Ferulic Acid Serum', type: 'Serum', key_ingredient: 'L-Ascorbic Acid (Vitamin C) 15%', benefit: 'Brightens skin tone, fades dark spots, antioxidant protection', otc: true, usage_tip: 'Apply 3-5 drops every morning on clean skin. Follow with SPF.', emoji: '??' },
    { name: 'Azelaic Acid 10% Cream', type: 'Topical', key_ingredient: 'Azelaic Acid', benefit: 'Fades post-acne marks, treats melasma, gentle for sensitive skin', otc: true, usage_tip: 'Apply twice daily. Mild tingling is normal initially.', emoji: '??' },
    { name: 'Alpha Arbutin 2% + HA Serum', type: 'Serum', key_ingredient: 'Alpha Arbutin', benefit: 'Targets uneven skin tone and hyperpigmentation clusters', otc: true, usage_tip: 'Use in your morning or evening routine before moisturizer.', emoji: '??' },
    { name: 'Broad-Spectrum SPF 50+ PA++++', type: 'SPF', key_ingredient: 'Tinosorb / Zinc Oxide', benefit: 'Essential: UV triggers melanin; SPF is #1 anti-pigmentation tool', otc: true, usage_tip: 'Apply generously every morning and reapply outdoors.', emoji: '??' },
    { name: 'Kojic Acid + Niacinamide Night Cream', type: 'Moisturizer', key_ingredient: 'Kojic Acid + Niacinamide', benefit: 'Inhibits tyrosinase enzyme to reduce melanin overproduction overnight', otc: true, usage_tip: 'Apply a small amount at night after serum step.', emoji: '??' },
  ],
  'eczema': [
    { name: 'Ceramide-Rich Barrier Repair Cream', type: 'Moisturizer', key_ingredient: 'Ceramides NP, AP, EOP + Hyaluronic Acid', benefit: 'Restores impaired skin barrier, locks in moisture, reduces flares', otc: true, usage_tip: 'Apply within 3 mins after bathing (soak-and-seal method). Use generously.', emoji: '???' },
    { name: 'Colloidal Oatmeal Soothing Lotion', type: 'Body Lotion', key_ingredient: 'Colloidal Oatmeal 1%', benefit: 'Calms intense itching, soothes inflamed skin, anti-inflammatory', otc: true, usage_tip: 'Apply 2-3 times daily on affected areas. Safe for children.', emoji: '??' },
    { name: 'Fragrance-Free Gentle Wash', type: 'Cleanser', key_ingredient: 'Glycerin + Mild Surfactants', benefit: 'Cleanses without stripping natural oils or triggering irritation', otc: true, usage_tip: 'Use lukewarm (not hot) water. Pat dry gently - do not rub.', emoji: '??' },
    { name: 'Hydrocortisone 1% Cream (Short-Term)', type: 'Topical', key_ingredient: 'Hydrocortisone (mild corticosteroid)', benefit: 'Reduces acute inflammation and itching during flare-ups', otc: true, usage_tip: 'Apply thin layer to affected area only. Use max 7 days without doctor advice.', emoji: '??' },
    { name: 'Zinc-Oxide Based Barrier Ointment', type: 'Topical', key_ingredient: 'Zinc Oxide + Petrolatum', benefit: 'Creates protective physical barrier on weeping or cracked eczema patches', otc: true, usage_tip: 'Apply to cracked or weeping areas as protective layer.', emoji: '??' },
  ],
  'psoriasis': [
    { name: 'Coal Tar Cream / Shampoo', type: 'Topical', key_ingredient: 'Coal Tar 1-2%', benefit: 'Slows skin cell overgrowth, reduces scaling and itching', otc: true, usage_tip: 'Apply and leave 5-10 mins before rinsing. Avoid sun exposure after use.', emoji: '?' },
    { name: 'Salicylic Acid Descaling Lotion', type: 'Body Lotion', key_ingredient: 'Salicylic Acid 3-6%', benefit: 'Softens and removes thick psoriatic scale buildup effectively', otc: true, usage_tip: 'Apply on scales before topical steroid for better penetration.', emoji: '??' },
    { name: 'Calcipotriol Cream (Dovonex)', type: 'Topical', key_ingredient: 'Calcipotriol (Vitamin D Analogue)', benefit: 'Reduces cell turnover in plaque psoriasis; first-line treatment', otc: false, usage_tip: 'Prescription required. Apply thin layer twice daily as directed.', emoji: '??' },
    { name: 'Heavy Duty Emollient (Petrolatum-Based)', type: 'Moisturizer', key_ingredient: 'White Petrolatum / Shea Butter', benefit: 'Maintains hydration, reduces cracking and secondary infection risk', otc: true, usage_tip: 'Apply multiple times daily especially after bathing.', emoji: '??' },
  ],
  'rosacea': [
    { name: 'Azelaic Acid 15% Gel (Finacea)', type: 'Topical', key_ingredient: 'Azelaic Acid', benefit: 'Reduces papules, pustules and background redness in rosacea', otc: false, usage_tip: 'Prescription strength. Apply twice daily on clean dry skin.', emoji: '??' },
    { name: 'Green-Tinted Mineral SPF 30 Primer', type: 'SPF', key_ingredient: 'Zinc Oxide + Iron Oxides', benefit: 'Physically blocks UV and neutralizes redness visually', otc: true, usage_tip: 'Apply daily. Mineral SPF avoids chemical filter irritation in rosacea.', emoji: '??' },
    { name: 'Sulfur Calming Wash', type: 'Cleanser', key_ingredient: 'Sulfur 5%', benefit: 'Gentle antimicrobial, reduces papulopustular rosacea outbreaks', otc: true, usage_tip: 'Use as face wash 1-2x daily. Follow with gentle fragrance-free moisturizer.', emoji: '??' },
    { name: 'Centella Asiatica (Cica) Soothing Gel Cream', type: 'Moisturizer', key_ingredient: 'Centella Asiatica + Panthenol', benefit: 'Calms visible redness and inflammation, supports skin barrier', otc: true, usage_tip: 'Apply twice daily. Works well under SPF layer.', emoji: '??' },
  ],
  'urticaria': [
    { name: 'Hydrocortisone 1% Anti-Itch Cream', type: 'Topical', key_ingredient: 'Hydrocortisone', benefit: 'Fast relief from hive-associated itching and swelling', otc: true, usage_tip: 'Apply to hives area. Avoid covering with bandage. Use 7 days max OTC.', emoji: '??' },
    { name: 'Calamine Lotion', type: 'Topical', key_ingredient: 'Calamine + Zinc Oxide', benefit: 'Classic skin-soothing and anti-itch for hives, rashes, and contact reactions', otc: true, usage_tip: 'Apply to affected skin with a cotton ball. Allow to dry. Reapply as needed.', emoji: '??' },
    { name: 'Cool Compress / Gel Pad', type: 'Topical', key_ingredient: 'Cold Therapy', benefit: 'Immediate itch and swelling relief via vasoconstriction', otc: true, usage_tip: 'Wrap ice in cloth or use cool gel pad for 10-15 mins on hives.', emoji: '??' },
  ],
  'dry skin': [
    { name: 'Hyaluronic Acid 2% + B5 Serum', type: 'Serum', key_ingredient: 'Sodium Hyaluronate (multi-weight HA)', benefit: 'Draws moisture deep into skin layers for intense hydration', otc: true, usage_tip: 'Apply on damp skin after cleansing for maximum effect.', emoji: '??' },
    { name: 'Rich Ceramide Barrier Moisturizer', type: 'Moisturizer', key_ingredient: 'Ceramides + Fatty Acids + Cholesterol', benefit: 'Repairs skin barrier, prevents transepidermal water loss (TEWL)', otc: true, usage_tip: 'Apply morning and night. Especially important in dry/cold weather.', emoji: '???' },
    { name: 'Fragrance-Free Gentle Hydrating Cleanser', type: 'Cleanser', key_ingredient: 'Glycerin + Ceramides', benefit: 'Cleanses without stripping, maintains hydration during washing', otc: true, usage_tip: 'Use lukewarm water. Pat skin dry - do not rub.', emoji: '??' },
    { name: 'Thick Body Butter / Ointment', type: 'Body Lotion', key_ingredient: 'Shea Butter + Petrolatum', benefit: 'Occlusive layer locks in moisture for severely dry or cracked skin', otc: true, usage_tip: 'Apply immediately after shower. Use on hands, elbows, and feet.', emoji: '??' },
  ],
  'fungal': [
    { name: 'Clotrimazole 1% Antifungal Cream', type: 'Topical', key_ingredient: 'Clotrimazole', benefit: 'Broad-spectrum antifungal for ringworm, athlete foot, jock itch', otc: true, usage_tip: 'Apply twice daily for 2-4 weeks even after symptoms resolve.', emoji: '??' },
    { name: 'Ketoconazole 1% Anti-Dandruff Shampoo', type: 'Cleanser', key_ingredient: 'Ketoconazole', benefit: 'Controls scalp/skin fungal overgrowth (Malassezia / dandruff)', otc: true, usage_tip: 'Lather and leave 3-5 mins before rinsing. 2-3x/week.', emoji: '??' },
    { name: 'Miconazole 2% Spray / Powder', type: 'Topical', key_ingredient: 'Miconazole Nitrate', benefit: 'Convenient spray for hard-to-reach areas; keeps skin dry post-treatment', otc: true, usage_tip: 'Spray on clean dry skin. Ideal for athletes foot and intertrigo.', emoji: '??' },
  ],
  'sunburn': [
    { name: 'Pure Aloe Vera Gel (99%)', type: 'Topical', key_ingredient: 'Aloe Barbadensis', benefit: 'Cools and soothes burnt skin, reduces inflammation immediately', otc: true, usage_tip: 'Store in fridge. Apply generously to sunburnt skin every few hours.', emoji: '??' },
    { name: 'After-Sun Lotion with Bisabolol', type: 'Body Lotion', key_ingredient: 'Bisabolol + Panthenol + HA', benefit: 'Replenishes moisture lost from sun exposure, reduces peeling', otc: true, usage_tip: 'Apply liberally 2-3x daily after sun exposure.', emoji: '??' },
    { name: 'Broad-Spectrum SPF 50+ Sunscreen', type: 'SPF', key_ingredient: 'Zinc Oxide + Avobenzone', benefit: 'Prevents further UV damage and future sunburn recurrence', otc: true, usage_tip: 'Apply 30 mins before going out. Reapply every 2 hrs.', emoji: '??' },
  ],
  'dandruff': [
    { name: 'Zinc Pyrithione Shampoo', type: 'Cleanser', key_ingredient: 'Zinc Pyrithione 1-2%', benefit: 'Reduces Malassezia yeast, controls flaking and itching', otc: true, usage_tip: 'Use 2-3x per week. Leave on 2-3 mins before rinsing.', emoji: '??' },
    { name: 'Ketoconazole 1% Shampoo', type: 'Cleanser', key_ingredient: 'Ketoconazole', benefit: 'Antifungal shampoo for persistent or severe dandruff/seborrhea', otc: true, usage_tip: 'Use twice weekly for 4 weeks then maintain with once weekly.', emoji: '??' },
    { name: 'Salicylic Acid Scalp Serum', type: 'Serum', key_ingredient: 'Salicylic Acid 2%', benefit: 'Exfoliates flakes from scalp surface, reduces buildup', otc: true, usage_tip: 'Apply directly to scalp. Do not rinse immediately; leave 15 mins.', emoji: '??' },
  ],
};

const SKIN_CATEGORY_KEYWORDS = [
  'dermatolog', 'skin', 'derm', 'eczema', 'psoriasis', 'acne', 'pigment',
  'rosacea', 'urticaria', 'hives', 'fungal', 'tinea', 'dandruff', 'seborrhea',
];

function isSkinCondition(condition, category) {
  const combined = `${condition} ${category}`.toLowerCase();
  return SKIN_CATEGORY_KEYWORDS.some(k => combined.includes(k));
}

function getProductRecommendations(predictedCondition, category) {
  if (!isSkinCondition(predictedCondition, category)) return null;
  const condLower = (predictedCondition || '').toLowerCase();
  for (const [key, products] of Object.entries(CONDITION_PRODUCT_MAP)) {
    if (condLower.includes(key)) return products;
  }
  return null;
}

module.exports = { getProductRecommendations, isSkinCondition };
