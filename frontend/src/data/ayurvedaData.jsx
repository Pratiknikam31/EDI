// src/data/ayurvedaData.js

const vataIcon = (
  <svg className="w-16 h-16 mb-4 text-[#ff8c00]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
  </svg>
); // Wind/Air
const pittaIcon = (
  <svg className="w-16 h-16 mb-4 text-[#e74c3c]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
  </svg>
); // Fire
const kaphaIcon = (
  <svg className="w-16 h-16 mb-4 text-[#27ae60]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
  </svg>
); // Earth/Water

export const doshaTypes = [
  {
    id: 'vata',
    name: 'Vata',
    tagline: 'The Energetic Creator',
    description: 'Vata is associated with air and space elements. Individuals with a dominant Vata dosha are often creative, energetic, and quick-witted. They tend to be thin, have dry skin, and can be prone to anxiety and irregular digestion. They thrive on warmth, routine, and grounding practices.',
    icon: vataIcon,
    colorClass: 'text-orange-500', 
    accentColor: '#ff8c00', 
    lifestyleSuggestions: {
      diet: [
        'Warm, cooked, nourishing foods',
        'Sweet, sour, and salty tastes',
        'Avoid cold, raw, and dry foods',
        'Regular meal times',
        'Include healthy fats (ghee, avocado)',
      ],
      exercise: [
        'Gentle and grounding exercises (Yoga, Tai Chi)',
        'Walking',
        'Avoid excessive or intense workouts',
      ],
      herbs: [
        'Ashwagandha (stress relief)',
        'Brahmi (calming, mental clarity)',
        'Triphala (digestive support)',
      ],
      routine: [
        'Consistent daily routine',
        'Abhyanga (self-oil massage)',
        'Warm baths',
        'Adequate rest (7-8 hours sleep)',
      ],
    },
  },
  {
    id: 'pitta',
    name: 'Pitta',
    tagline: 'The Fiery Leader',
    description: 'Pitta is governed by fire and water elements. Pitta individuals are often intelligent, ambitious, and strong-willed, with a fiery digestion and metabolism. They may have warm skin, a strong appetite, and can be prone to anger or irritability. They benefit from cooling, calming practices and moderation.',
    icon: pittaIcon,
    colorClass: 'text-red-600', 
    accentColor: '#e74c3c', 
    lifestyleSuggestions: {
      diet: [
        'Cooling, non-spicy foods',
        'Sweet, bitter, and astringent tastes',
        'Avoid hot, spicy, oily, and fried foods',
        'Ample fresh fruits and vegetables',
        'Include ghee and olive oil in moderation',
      ],
      exercise: [
        'Moderate, non-competitive exercise (Swimming, hiking)',
        'Avoid exercising in the midday sun',
        'Cool down after workouts',
      ],
      herbs: [
        'Neem (cooling, detoxifying)',
        'Shatavari (cooling, nourishing)',
        'Aloe Vera (soothing)',
      ],
      routine: [
        'Avoid skipping meals',
        'Engage in relaxing activities (nature walks)',
        'Manage anger and stress through meditation',
        'Ensure sufficient hydration',
      ],
    },
  },
  {
    id: 'kapha',
    name: 'Kapha',
    tagline: 'The Calm Sustainer',
    description: 'Kapha is linked to earth and water elements. Kapha types are generally calm, stable, and strong, with good stamina. They tend to have oily skin, thick hair, and can be prone to sluggishness, weight gain, and congestion. They benefit from stimulation, warmth, and invigorating activities.',
    icon: kaphaIcon,
    colorClass: 'text-green-700', 
    accentColor: '#27ae60', 
    lifestyleSuggestions: {
      diet: [
        'Warm, light, and dry foods',
        'Pungent, bitter, and astringent tastes',
        'Avoid heavy, oily, sweet, and cold foods',
        'Minimize dairy and excess salt',
        'Light and frequent meals',
      ],
      exercise: [
        'Vigorous, stimulating exercise (Running, cycling, dancing)',
        'Stay active and avoid stagnation',
        'Regular walks',
      ],
      herbs: [
        'Ginger (stimulating, warming)',
        'Turmeric (anti-inflammatory)',
        'Pippali (respiratory support)',
      ],
      routine: [
        'Wake up early',
        'Regular mental and physical stimulation',
        'Avoid napping during the day',
        'Stay warm and dry',
      ],
    },
  },
];