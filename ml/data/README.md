# AyuCare ML Datasets

This directory contains the curated training datasets used for the **AyuCare Health Insights** Machine Learning pipeline.

## Files

1. **`ayurvedic_dataset_v3_1000.csv`**
   - **Rows**: 1,000 synthetic & clinically curated clinical records
   - **Key Features**:
     - `condition_name`: Target classification label (21 conditions)
     - `symptom_keywords`: Tokenized primary symptoms
     - `common_symptoms`, `typical_symptoms`, `early_symptoms`: Contextual clinical symptom descriptions
     - `age_group`: Demographic stage (`young adult`, `general adult`, `middle-aged`, `older adult`)
     - `condition_type`: Chronicity pattern (`acute`, `acute/recurrent`, `chronic`, `recurrent`)
     - `severity`: Self-reported intensity (`mild`, `mild-to-moderate`, `moderate`)
     - `dosha_association`: Constitutional dosha imbalance (`Vata`, `Pitta`, `Kapha`, dual doshas)
     - `ayurvedic_herbs`, `herb_purpose`, `traditional_formulations`: Traditional remedies
     - `recommended_diet`, `foods_to_consider`, `foods_to_limit`: Pathya & Apathya guidelines
     - `lifestyle_recommendations`, `yoga_pranayama`, `sleep_recommendations`: Dinacharya principles

2. **`modern_medicine_dataset_v3_1000.csv`**
   - **Rows**: 1,000 aligned records matching conditions with conventional medicine guidelines
   - **Key Features**:
     - `condition_name`: Target classification label
     - `modern_medical_context`: Evidence-based etiology & clinical overview
     - `diagnostic_tests`: Recommended lab evaluations & examinations
     - `supportive_care`: Conservative outpatient & home remedies
     - `red_flag_symptoms`: Emergency triage indicators
     - `when_to_seek_medical_help`: Urgent medical consultation thresholds
     - `professional_care_required`: Boolean triage requirement

## Usage

To re-train the model on these datasets, run:
```bash
python ml/train.py
```
Model artifacts (TF-IDF vectorizer, one-hot encoders, logistic regression classifier, and knowledge base JSON) will be exported to `ml/artifacts/`.
