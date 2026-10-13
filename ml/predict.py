import os
import sys
import json
import joblib
import pandas as pd
import numpy as np

# Cache loaded artifacts in module scope
_PIPELINE = None
_KB = None
_METADATA = None
_VOCAB = None

ARTIFACTS_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "artifacts")

def load_artifacts():
    global _PIPELINE, _KB, _METADATA, _VOCAB
    if _PIPELINE is None:
        model_path = os.path.join(ARTIFACTS_DIR, "health_insights_model.joblib")
        if not os.path.exists(model_path):
            raise FileNotFoundError(f"Model artifact not found at {model_path}. Run ml/train.py first.")
        _PIPELINE = joblib.load(model_path)

    if _KB is None:
        kb_path = os.path.join(ARTIFACTS_DIR, "condition_knowledge_base.json")
        with open(kb_path, 'r', encoding='utf-8') as f:
            _KB = json.load(f)

    if _METADATA is None:
        meta_path = os.path.join(ARTIFACTS_DIR, "model_metadata.json")
        with open(meta_path, 'r', encoding='utf-8') as f:
            _METADATA = json.load(f)

    if _VOCAB is None:
        vocab_path = os.path.join(ARTIFACTS_DIR, "symptoms_vocabulary.json")
        with open(vocab_path, 'r', encoding='utf-8') as f:
            _VOCAB = json.load(f)

    return _PIPELINE, _KB, _METADATA, _VOCAB

def predict_health_insights(input_data):
    """
    Accepts dictionary:
    {
        "symptoms": ["bloating", "abdominal fullness"] or "bloating, abdominal fullness",
        "age_group": "general adult",
        "condition_type": "acute/recurrent",
        "severity": "mild"
    }
    """
    pipeline, kb, metadata, vocab = load_artifacts()

    # Normalize symptoms input
    symptoms_val = input_data.get('symptoms', '')
    if isinstance(symptoms_val, list):
        symptom_text = " ".join([str(s).strip() for s in symptoms_val if str(s).strip()]).lower()
    else:
        symptom_text = str(symptoms_val).replace(';', ' ').replace(',', ' ').lower().strip()

    if not symptom_text:
        symptom_text = "unclear symptoms vague discomfort"

    # Normalize categorical inputs
    age_raw = str(input_data.get('age_group', 'general adult')).lower()
    if 'young' in age_raw:
        age_group = 'young adult'
    elif 'middle' in age_raw:
        age_group = 'middle-aged'
    elif 'older' in age_raw or 'senior' in age_raw:
        age_group = 'older adult'
    elif 'child' in age_raw:
        age_group = 'child context'
    elif 'adolescent' in age_raw or 'teen' in age_raw:
        age_group = 'adolescent context'
    else:
        age_group = 'general adult'

    cond_type_raw = str(input_data.get('condition_type', 'acute/recurrent')).lower()
    if 'chronic/recurrent' in cond_type_raw:
        condition_type = 'chronic/recurrent'
    elif 'acute/chronic' in cond_type_raw:
        condition_type = 'acute/chronic'
    elif 'chronic' in cond_type_raw:
        condition_type = 'chronic'
    elif 'acute/recurrent' in cond_type_raw or 'flare' in cond_type_raw:
        condition_type = 'acute/recurrent'
    elif 'recurrent' in cond_type_raw:
        condition_type = 'recurrent'
    elif 'acute' in cond_type_raw:
        condition_type = 'acute'
    else:
        condition_type = 'acute/recurrent'

    sev_raw = str(input_data.get('severity', 'mild')).lower()
    if 'mild-to-moderate' in sev_raw:
        severity = 'mild-to-moderate'
    elif 'moderate' in sev_raw:
        severity = 'moderate'
    elif 'mild' in sev_raw:
        severity = 'mild'
    else:
        severity = 'mild'

    input_df = pd.DataFrame([{
        'symptom_text': symptom_text,
        'age_group': age_group,
        'condition_type': condition_type,
        'severity': severity
    }])

    # Model inference
    probabilities = pipeline.predict_proba(input_df)[0]
    classes = pipeline.classes_

    # Top predictions sorted by probability descending
    top_indices = np.argsort(probabilities)[::-1]
    top_predictions = []
    for idx in top_indices[:4]:
        prob = float(probabilities[idx])
        if prob > 0.005:  # filter negligible noise
            top_predictions.append({
                'condition_name': classes[idx],
                'probability': round(prob * 100, 1),
                'confidence_ratio': round(prob, 4)
            })

    # Extract contributing tokens that matched TF-IDF vocab
    try:
        tfidf = pipeline.named_steps['prep'].named_transformers_['text']
        feature_names = set(tfidf.get_feature_names_out())
        tokens = [t for t in symptom_text.split() if t in feature_names]
        contributing_factors = list(dict.fromkeys(tokens))[:6]
    except Exception:
        contributing_factors = []

    # Out-of-Vocabulary / Unseen Condition Safety Guard
    if len(contributing_factors) == 0:
        best_condition = 'Insufficient Information'
        best_probability = 15.0
        details = kb.get('Insufficient Information', {})
        description_text = (
            "The reported symptoms fall outside the model's trained clinical conditions or do not match "
            "recognized patterns. Automated medication or herb suggestions are safely withheld. "
            "Please consult a certified physician or Ayurvedic practitioner for proper diagnostic workup."
        )
    else:
        best_condition = top_predictions[0]['condition_name'] if top_predictions else classes[top_indices[0]]
        best_probability = top_predictions[0]['probability'] if top_predictions else round(float(probabilities[top_indices[0]]) * 100, 1)
        details = kb.get(best_condition, {})
        description_text = details.get('description', '')

        # Generate structured Do's and Don'ts
        what_to_do = []
        if details.get('ayurvedic_home_remedies'):
            what_to_do.append(f"Home Care: {details.get('ayurvedic_home_remedies')}")
        if details.get('foods_to_consider') or details.get('recommended_diet'):
            what_to_do.append(f"Dietary Guidance: Favor wholesome foods such as {details.get('foods_to_consider') or details.get('recommended_diet')}")
        if details.get('lifestyle_recommendations'):
            what_to_do.append(f"Daily Routine: {details.get('lifestyle_recommendations')}")
        if details.get('yoga_pranayama'):
            what_to_do.append(f"Yoga & Breathwork: Practice gentle postures like {details.get('yoga_pranayama')}")
        if details.get('supportive_care'):
            what_to_do.append(f"Clinical Support: {details.get('supportive_care')}")
        what_to_do.append("Maintain consistent hydration with warm water or herbal teas throughout the day")
        what_to_do.append("Ensure 7-8 hours of uninterrupted restorative sleep in a dark, quiet room")

        what_not_to_do = []
        if details.get('foods_to_limit'):
            what_not_to_do.append(f"Dietary Restriction: Strictly avoid {details.get('foods_to_limit')}")
        if details.get('medicine_precautions'):
            what_not_to_do.append(f"Medication Safety: {details.get('medicine_precautions')}")
        what_not_to_do.append("Do NOT consume cold, refrigerated drinks, iced food, or heavy deep-fried snacks")
        what_not_to_do.append("Avoid suppressing natural bodily urges (Vega-dharana) like urination or bowel movements")
        what_not_to_do.append("Do NOT self-medicate with high-dose painkillers or unverified pharmaceutical combinations")
        what_not_to_do.append("Avoid sudden intense physical overexertion or prolonged sitting in poor posture")
        if details.get('red_flag_symptoms'):
            what_not_to_do.append(f"Emergency Warning: Do NOT ignore red flags such as {details.get('red_flag_symptoms')}")

        return {
            'success': True,
            'predicted_condition': best_condition,
            'confidence_score': best_probability,
            'top_predictions': top_predictions,
            'category': details.get('category', 'Uncertain / Safety Assessment'),
            'dosha_association': details.get('dosha_association', 'Not clearly established'),
            'description': description_text,
            'contributing_factors': contributing_factors,
            'what_to_do': what_to_do[:6],
            'what_not_to_do': what_not_to_do[:6],
            'ayurvedic_insights': {
            'perspective': details.get('ayurvedic_perspective', ''),
            'herbs': details.get('ayurvedic_herbs', ''),
            'herb_purpose': details.get('herb_purpose', ''),
            'formulations': details.get('traditional_formulations', ''),
            'home_remedies': details.get('ayurvedic_home_remedies', ''),
            'diet_recommendation': details.get('recommended_diet', ''),
            'foods_to_consider': details.get('foods_to_consider', ''),
            'foods_to_limit': details.get('foods_to_limit', ''),
            'yoga_pranayama': details.get('yoga_pranayama', ''),
            'lifestyle': details.get('lifestyle_recommendations', ''),
            'stress_management': details.get('stress_management', ''),
            'sleep': details.get('sleep_recommendations', ''),
            'evidence_level': details.get('evidence_level', 'traditional_use')
        },
        'modern_medical_insights': {
            'medical_context': details.get('modern_medical_context', ''),
            'suggested_medicines': details.get('suggested_medicines', 'Symptomatic therapy under medical advice'),
            'medicine_class': details.get('medicine_class', 'Clinical supportive care'),
            'medicine_purpose': details.get('medicine_purpose', 'Symptom relief & management'),
            'prescription_required': details.get('prescription_required', False),
            'common_side_effects': details.get('common_side_effects', 'Minor GI upset or drowsiness possible'),
            'precautions': details.get('medicine_precautions', 'Consult physician or pharmacist before use'),
            'diagnostic_tests': details.get('diagnostic_tests', 'Routine clinical consultation'),
            'supportive_care': details.get('supportive_care', 'Adequate rest and fluid intake')
        },
        'safety_and_triage': {
            'red_flag_symptoms': details.get('red_flag_symptoms', ''),
            'when_to_seek_medical_help': details.get('when_to_seek_medical_help', ''),
            'professional_care_required': details.get('professional_care_required', False)
        },
        'model_info': {
            'model_name': metadata.get('model_name', 'Logistic Regression (L2 Regularized)'),
            'accuracy': metadata.get('final_test_accuracy', 1.0)
        },
        'disclaimer': (
            "AyuCare Health Insights is powered by a machine learning model trained on curated integrative "
            "health datasets. This assessment is purely educational and informational. It does not constitute a "
            "formal medical diagnosis, prescription, or clinical treatment. If you experience severe symptoms, "
            "unusual pain, or red flags, please consult a qualified healthcare professional immediately."
        )
    }

if __name__ == "__main__":
    payload_str = ""
    if len(sys.argv) > 1:
        payload_str = sys.argv[1]
    elif not sys.stdin.isatty():
        payload_str = sys.stdin.read()

    if not payload_str.strip():
        # Demo test
        sample_input = {
            "symptoms": ["bloating", "abdominal fullness", "gas"],
            "age_group": "general adult",
            "condition_type": "acute/recurrent",
            "severity": "mild"
        }
        res = predict_health_insights(sample_input)
        print(json.dumps(res, indent=2))
    else:
        try:
            data = json.loads(payload_str)
            res = predict_health_insights(data)
            print(json.dumps(res))
        except Exception as e:
            print(json.dumps({"success": False, "error": str(e)}))
