// backend/src/services/healthRiskAssessmentService.js
// Service orchestrating deterministic scoring, Gemini AI explanation, and graceful fallback

const crypto = require('crypto');
const { GoogleGenAI } = require('@google/genai');
const { calculateHealthRiskAssessment } = require('../utils/healthRiskRules');

const CANDIDATE_MODELS = [
  process.env.GEMINI_MODEL,
  'gemini-3.6-flash',
  'gemini-2.5-flash',
  'gemini-2.0-flash',
  'gemini-1.5-flash',
].filter(Boolean);

const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  return new GoogleGenAI({ apiKey });
};

/**
 * Generate rich, personalized fallback insights when AI service is unreachable
 */
function generateDeterministicFallback(calculation, doshaProfile) {
  const { overallScore, overallConcern, categories, userMetrics } = calculation;

  const strengths = [];
  const areasToImprove = [];
  const recommendations = [];

  // Identify strengths (lower concern) and areas to improve (moderate/higher concern)
  Object.values(categories).forEach((cat) => {
    if (cat.score < 30) {
      strengths.push(`${cat.shortName}: Excellent balance (${cat.selectedOption}).`);
    } else if (cat.score >= 50) {
      areasToImprove.push(`${cat.shortName}: Currently rated as ${cat.concern.shortLabel.toLowerCase()} (${cat.selectedOption}).`);
    }
  });

  if (strengths.length === 0) {
    strengths.push('You have taken a proactive step by initiating this comprehensive wellness assessment.');
  }

  if (areasToImprove.length === 0) {
    areasToImprove.push('All major lifestyle markers are currently within favorable wellness ranges.');
  }

  // Generate actionable lifestyle recommendations based on highest-concern categories
  if (categories.sleep.score >= 50) {
    recommendations.push('Establish a consistent sleep schedule (aim for 7–8 hours) and turn off screens 45 minutes before rest.');
  }
  if (categories.activity.score >= 50) {
    recommendations.push('Incorporate 20–30 minutes of moderate movement or brisk walking at least 3–4 days each week.');
  }
  if (categories.hydration.score >= 45) {
    recommendations.push('Increase your daily water intake to 2–2.5 liters to optimize cellular hydration and metabolism.');
  }
  if (categories.nutrition.score >= 45) {
    recommendations.push('Nourish your digestive fire (Agni) with freshly prepared, colorful vegetables and consistent meal timings.');
  }
  if (categories.stress.score >= 45) {
    recommendations.push('Practice 5–10 minutes of conscious deep breathing (Pranayama) or mindful relaxation daily.');
  }
  if (categories.sedentary.score >= 55) {
    recommendations.push('Break up prolonged sitting periods with brief 2-minute standing and stretching intervals every hour.');
  }

  if (recommendations.length < 3) {
    recommendations.push('Maintain your current positive daily habits while tracking your seasonal energy patterns.');
  }

  let ayurvedicContext = 'Ayurvedic wisdom emphasizes balancing mind, body, and daily rhythms (Dinacharya). Living in harmony with your natural body constitution and seasonal cycles helps maintain sustained vitality.';
  if (doshaProfile) {
    ayurvedicContext = `Based on your ${doshaProfile} profile, focus on calming daily rituals, warm nourishing foods, and mindful pacing to maintain constitutional harmony.`;
  }

  let professionalCareNote = 'This assessment provides educational wellness insights based on self-reported lifestyle habits. For any health conditions, changes to medications, or medical diagnostics, always consult a qualified healthcare professional.';
  if (userMetrics.hasUrgentSymptoms) {
    professionalCareNote = 'IMPORTANT SAFETY NOTICE: Your responses contain mentions of symptoms that may require prompt clinical evaluation. Please seek immediate advice from a qualified doctor or emergency medical service. This tool does not diagnose conditions.';
  }

  return {
    summary: `Your overall lifestyle evaluation indicates a ${overallConcern.toLowerCase()} (Score: ${overallScore}/100). By focusing on foundational daily routines—especially ${areasToImprove[0] ? areasToImprove[0].split(':')[0] : 'daily rhythms'}—you can substantially enhance your vitality and resilience.`,
    strengths,
    areasToImprove,
    recommendations: recommendations.slice(0, 4),
    professionalCareNote,
    ayurvedicContext,
  };
}

/**
 * Executes assessment analysis with deterministic scoring followed by Gemini explanation
 */
async function performHealthRiskAssessment(formData, userContext = {}) {
  // 1. Calculate deterministic scores
  const calculation = calculateHealthRiskAssessment(formData);
  const assessmentId = crypto.randomUUID();
  const doshaProfile = userContext.dosha || userContext.bodyType || null;

  // 2. Prepare Gemini prompt
  const client = getGeminiClient();
  let aiInsights = null;
  let isAIFallback = false;

  if (client) {
    const promptPayload = {
      overallScore: calculation.overallScore,
      wellnessLevel: calculation.overallConcern,
      userMetrics: {
        age: calculation.userMetrics.age,
        bmi: calculation.userMetrics.bmi,
        bmiCategory: calculation.userMetrics.bmiCategory,
        healthGoal: calculation.userMetrics.healthGoal,
        concerns: calculation.userMetrics.concernsText,
      },
      categoryScores: {
        sleep: { score: calculation.categories.sleep.score, option: calculation.categories.sleep.selectedOption, concern: calculation.categories.sleep.concern.shortLabel },
        physicalActivity: { score: calculation.categories.activity.score, option: calculation.categories.activity.selectedOption, concern: calculation.categories.activity.concern.shortLabel },
        hydration: { score: calculation.categories.hydration.score, option: calculation.categories.hydration.selectedOption, concern: calculation.categories.hydration.concern.shortLabel },
        nutrition: { score: calculation.categories.nutrition.score, option: calculation.categories.nutrition.selectedOption, concern: calculation.categories.nutrition.concern.shortLabel },
        stress: { score: calculation.categories.stress.score, option: calculation.categories.stress.selectedOption, concern: calculation.categories.stress.concern.shortLabel },
        sedentaryBehavior: { score: calculation.categories.sedentary.score, option: calculation.categories.sedentary.selectedOption, concern: calculation.categories.sedentary.concern.shortLabel },
        generalWellbeing: { score: calculation.categories.wellbeing.score, option: calculation.categories.wellbeing.selectedOption, concern: calculation.categories.wellbeing.concern.shortLabel },
      },
      doshaContext: doshaProfile || 'Not specified',
      hasUrgentSymptoms: calculation.userMetrics.hasUrgentSymptoms,
    };

    const systemInstruction = `You are the AI Health & Wellness Assessment Specialist for the AyuRaksha holistic healthcare platform.
Your task is to analyze DETERMINISTICALLY CALCULATED lifestyle and wellness scores and explain them clearly, warmly, and constructively.

STRICT MEDICAL & SAFETY RULES:
1. You MUST NOT invent, calculate, or alter any numerical scores. The backend calculation is the sole authority.
2. You MUST NOT diagnose diseases or predict clinical conditions. This is a lifestyle & wellness screening tool, not a medical device.
3. You MUST NOT tell the user to stop or alter prescribed medications.
4. You MUST distinguish traditional Ayurvedic lifestyle principles (Dinacharya, Dosha balance) from emergency medical treatment.
5. If hasUrgentSymptoms is true, you MUST state strongly in professionalCareNote that the reported symptoms warrant immediate professional medical evaluation.

RESPONSE FORMAT:
You MUST respond with valid JSON adhering to this exact schema:
{
  "summary": "A warm 2-3 sentence overview explaining what the overall score (${calculation.overallScore}/100 - ${calculation.overallConcern}) means for the user's daily vitality.",
  "strengths": ["Clear strength 1", "Clear strength 2"],
  "areasToImprove": ["Area 1 needing attention with gentle rationale", "Area 2 needing attention"],
  "recommendations": ["Actionable lifestyle tip 1", "Actionable lifestyle tip 2", "Actionable lifestyle tip 3"],
  "professionalCareNote": "Appropriate healthcare safety note and guidance on consulting medical professionals.",
  "ayurvedicContext": "A brief Ayurvedic wellness perspective connecting the findings to constitutional balance, digestion (Agni), or routine (Dinacharya)."
}`;

    for (const modelName of [...new Set(CANDIDATE_MODELS)]) {
      try {
        console.log(`[HealthRiskAssessment] Requesting AI interpretation via ${modelName}...`);
        const response = await client.models.generateContent({
          model: modelName,
          contents: [{ role: 'user', parts: [{ text: JSON.stringify(promptPayload) }] }],
          config: {
            systemInstruction,
            responseMimeType: 'application/json',
          },
        });

        const rawText = response.text ? response.text.trim() : '';
        if (rawText) {
          const parsed = JSON.parse(rawText);
          if (parsed && parsed.summary && Array.isArray(parsed.recommendations)) {
            aiInsights = {
              summary: String(parsed.summary),
              strengths: Array.isArray(parsed.strengths) ? parsed.strengths.map(String) : [],
              areasToImprove: Array.isArray(parsed.areasToImprove) ? parsed.areasToImprove.map(String) : [],
              recommendations: parsed.recommendations.map(String),
              professionalCareNote: String(parsed.professionalCareNote || ''),
              ayurvedicContext: String(parsed.ayurvedicContext || ''),
            };
            console.log(`[HealthRiskAssessment] AI interpretation generated successfully with ${modelName}`);
            break;
          }
        }
      } catch (err) {
        console.warn(`[HealthRiskAssessment] Model ${modelName} failed:`, err.message);
      }
    }
  }

  // Fallback if AI was unavailable or failed
  if (!aiInsights) {
    console.warn('[HealthRiskAssessment] AI interpretation unavailable; using deterministic fallback insights.');
    aiInsights = generateDeterministicFallback(calculation, doshaProfile);
    isAIFallback = true;
  }

  // Guarantee urgent medical flag is reflected in professional care note
  if (calculation.userMetrics.hasUrgentSymptoms) {
    aiInsights.professionalCareNote =
      'URGENT MEDICAL NOTICE: Your responses mention acute symptoms that require prompt clinical examination. Please contact an emergency health provider or a qualified physician immediately. This wellness assessment cannot diagnose or treat urgent conditions.';
  }

  return {
    id: assessmentId,
    overallScore: calculation.overallScore,
    overallConcern: calculation.overallConcern,
    concernSummary: calculation.concernSummary,
    categories: calculation.categories,
    userMetrics: calculation.userMetrics,
    insights: aiInsights,
    isAIFallback,
    fallbackNotice: isAIFallback
      ? 'AI insights are temporarily running in baseline mode. Your full assessment score and recommendations are fully calculated.'
      : null,
    disclaimer:
      'This assessment provides general wellness and educational information. It is not a medical diagnosis and does not replace advice, diagnosis, or treatment from a qualified healthcare professional.',
    evaluatedAt: calculation.evaluatedAt,
  };
}

module.exports = {
  performHealthRiskAssessment,
  generateDeterministicFallback,
};
