import os
import sys
import json
import joblib
import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split, StratifiedKFold, cross_val_score
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.preprocessing import OneHotEncoder
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import RandomForestClassifier, ExtraTreesClassifier
from sklearn.naive_bayes import MultinomialNB
from sklearn.metrics import (
    accuracy_score, precision_score, recall_score, f1_score,
    confusion_matrix, classification_report
)

def build_and_train():
    print("=" * 60)
    print("AYU-RAKSHA HEALTH INSIGHTS: ML TRAINING PIPELINE")
    print("=" * 60)

    # 1. Load Datasets
    current_dir = os.path.dirname(os.path.abspath(__file__))
    base_dir = os.path.dirname(current_dir)
    data_dir = os.path.join(current_dir, "data")

    ayu_path = os.path.join(data_dir, "ayurvedic_dataset_v3_1000.csv")
    if not os.path.exists(ayu_path):
        ayu_path = os.path.join(base_dir, "ayurvedic_dataset_v3_1000.csv")

    med_path = os.path.join(data_dir, "modern_medicine_dataset_v3_1000.csv")
    if not os.path.exists(med_path):
        med_path = os.path.join(base_dir, "modern_medicine_dataset_v3_1000.csv")

    if not os.path.exists(ayu_path):
        raise FileNotFoundError(f"Ayurvedic dataset not found at {ayu_path}")
    if not os.path.exists(med_path):
        raise FileNotFoundError(f"Modern medicine dataset not found at {med_path}")

    print(f"Loading datasets from: {ayu_path} and {med_path}...")
    ayu_df = pd.read_csv(ayu_path)
    med_df = pd.read_csv(med_path)

    print(f"Ayurvedic Dataset Shape: {ayu_df.shape}")
    print(f"Modern Medicine Dataset Shape: {med_df.shape}")

    # 2. Data Cleaning & Feature Preparation
    # We combine symptom text features from symptom_keywords, common_symptoms, early_symptoms, typical_symptoms
    def extract_text(row):
        parts = [
            str(row.get('symptom_keywords', '') or ''),
            str(row.get('common_symptoms', '') or ''),
            str(row.get('typical_symptoms', '') or ''),
            str(row.get('early_symptoms', '') or '')
        ]
        return " ".join([p for p in parts if p and p != 'nan']).lower().strip()

    ayu_df['symptom_text'] = ayu_df.apply(extract_text, axis=1)
    ayu_df['age_group'] = ayu_df['age_group'].fillna('general adult').str.strip().str.lower()
    ayu_df['condition_type'] = ayu_df['condition_type'].fillna('acute/recurrent').str.strip().str.lower()
    ayu_df['severity'] = ayu_df['severity'].fillna('mild').str.strip().str.lower()
    ayu_df['condition_name'] = ayu_df['condition_name'].fillna('Insufficient Information').str.strip()

    X = ayu_df[['symptom_text', 'age_group', 'condition_type', 'severity']]
    y = ayu_df['condition_name']

    class_counts = y.value_counts()
    print("\nClass Distribution (21 Conditions):")
    for name, cnt in class_counts.items():
        print(f"  - {name}: {cnt} instances")

    # 3. Train-Test Split (80% Train, 20% Holdout Test with Stratification)
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.20, random_state=42, stratify=y
    )
    print(f"\nTrain set: {X_train.shape[0]} samples | Test set: {X_test.shape[0]} samples")

    # 4. Preprocessor: TF-IDF for symptoms text + OneHotEncoder for patient clinical metadata
    preprocessor = ColumnTransformer(
        transformers=[
            (
                'text',
                TfidfVectorizer(
                    token_pattern=r'(?u)\b[a-zA-Z]{2,}\b',
                    ngram_range=(1, 2),
                    sublinear_tf=True,
                    max_features=500
                ),
                'symptom_text'
            ),
            (
                'cat',
                OneHotEncoder(handle_unknown='ignore', sparse_output=False),
                ['age_group', 'condition_type', 'severity']
            )
        ]
    )

    # 5. Candidate Models & Benchmarking
    candidate_models = {
        'Logistic Regression (L2, Balanced)': LogisticRegression(
            C=8.0,
            max_iter=1000,
            class_weight='balanced',
            random_state=42
        ),
        'Random Forest (Balanced, n=120)': RandomForestClassifier(
            n_estimators=120,
            max_depth=20,
            class_weight='balanced',
            random_state=42,
            n_jobs=-1
        ),
        'Extra Trees (n=120)': ExtraTreesClassifier(
            n_estimators=120,
            max_depth=20,
            random_state=42,
            n_jobs=-1
        ),
        'Multinomial Naive Bayes': MultinomialNB(alpha=0.2)
    }

    cv = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)
    model_evaluations = {}

    print("\n--- 5-Fold Stratified Cross-Validation on Training Data ---")
    best_model_name = None
    best_cv_score = -1.0

    for name, clf in candidate_models.items():
        pipeline = Pipeline([('prep', preprocessor), ('clf', clf)])
        cv_scores = cross_val_score(pipeline, X_train, y_train, cv=cv, scoring='accuracy', n_jobs=-1)
        mean_cv = float(cv_scores.mean())
        std_cv = float(cv_scores.std())
        print(f"  {name:35s} | Mean CV Accuracy: {mean_cv:.4f} (+/- {std_cv:.4f})")

        # Fit on full train set to test on holdout
        pipeline.fit(X_train, y_train)
        y_pred = pipeline.predict(X_test)
        test_acc = accuracy_score(y_test, y_pred)
        weighted_f1 = f1_score(y_test, y_pred, average='weighted', zero_division=0)
        macro_f1 = f1_score(y_test, y_pred, average='macro', zero_division=0)
        weighted_prec = precision_score(y_test, y_pred, average='weighted', zero_division=0)
        weighted_rec = recall_score(y_test, y_pred, average='weighted', zero_division=0)

        model_evaluations[name] = {
            'cv_mean_accuracy': mean_cv,
            'cv_std_accuracy': std_cv,
            'test_accuracy': float(test_acc),
            'weighted_precision': float(weighted_prec),
            'weighted_recall': float(weighted_rec),
            'weighted_f1': float(weighted_f1),
            'macro_f1': float(macro_f1)
        }

        if mean_cv > best_cv_score or (mean_cv == best_cv_score and name.startswith('Logistic')):
            best_cv_score = mean_cv
            best_model_name = name

    print(f"\nSelected Model: {best_model_name} (CV: {best_cv_score:.4f})")

    # 6. Train Final Pipeline
    selected_clf = candidate_models[best_model_name]
    final_pipeline = Pipeline([('prep', preprocessor), ('clf', selected_clf)])
    final_pipeline.fit(X_train, y_train)

    y_test_pred = final_pipeline.predict(X_test)
    y_test_proba = final_pipeline.predict_proba(X_test)
    final_report = classification_report(y_test, y_test_pred, output_dict=True, zero_division=0)
    conf_matrix = confusion_matrix(y_test, y_test_pred, labels=final_pipeline.classes_)

    print("\nFinal Test Classification Report (Summary):")
    print(f"  Test Accuracy:     {accuracy_score(y_test, y_test_pred):.4f}")
    print(f"  Weighted Precision:{precision_score(y_test, y_test_pred, average='weighted', zero_division=0):.4f}")
    print(f"  Weighted Recall:   {recall_score(y_test, y_test_pred, average='weighted', zero_division=0):.4f}")
    print(f"  Weighted F1-Score: {f1_score(y_test, y_test_pred, average='weighted', zero_division=0):.4f}")

    # 7. Build Curated Clinical & Ayurvedic Knowledge Repository
    # For every unique condition_name, compile the rich knowledge from both datasets
    print("\nBuilding Cross-Disciplinary Knowledge Base (Ayurveda + Modern Medicine)...")

    CONDITION_MAP_AYU_TO_MED = {
        'Acid Reflux / Heartburn': 'GERD / Acid Reflux',
        'Acne (Mild)': 'Acne Vulgaris (Mild)',
        'Allergic Rhinitis': 'Allergic Rhinitis',
        'Back Discomfort (Mild)': 'Mild Mechanical Low Back Pain',
        'Bloating': 'Indigestion / Dyspepsia',
        'Common Cold': 'Common Cold',
        'Constipation': 'Constipation',
        'Cough (Dry)': 'Cough (Acute)',
        'Dry Skin': 'Atopic Dermatitis / Eczema (Mild)',
        'Fatigue (Mild)': 'Mild Stress / Adjustment Symptoms',
        'Hypertension (Educational Supportive)': 'Hypertension (Educational)',
        'Indigestion': 'Indigestion / Dyspepsia',
        'Insufficient Information': 'Insufficient Information',
        'Mild Headache': 'Tension-Type Headache',
        'Mild Joint Pain': 'Mild Joint Pain / Arthralgia',
        'Muscle Soreness': 'Mild Mechanical Low Back Pain',
        'Obesity (Supportive Context)': 'Obesity (Educational)',
        'Sleep Difficulty': 'Insomnia (Mild)',
        'Sore Throat (Mild)': 'Sore Throat',
        'Stress (Mild)': 'Mild Stress / Adjustment Symptoms',
        'Type 2 Diabetes (Educational Supportive)': 'Type 2 Diabetes Mellitus (Educational)',
    }

    CLASSICAL_AYURVEDIC_FORMULATIONS = {
        'Acid Reflux / Heartburn': 'Avipattikar Churna; Kamadudha Ras; Shankha Bhasma; Amla Juice',
        'Acne (Mild)': 'Khadirarishta; Manjishtadi Kwatha; Neem Taila / Lepa; Kaishore Guggulu',
        'Allergic Rhinitis': 'Sitopaladi Churna with Honey; Haridra Khanda; Anu Taila (Nasya)',
        'Back Discomfort (Mild)': 'Yograj Guggulu; Mahanarayan Taila (external application); Ashwagandharishta',
        'Bloating': 'Hingwashtak Churna; Lavan Bhaskar Churna; Jeerakarishta; Ajwain Arka',
        'Common Cold': 'Sitopaladi Churna; Talisadi Churna; Tribhuvankirti Ras; Tulsi-Ginger Kwatha',
        'Constipation': 'Triphala Churna; Haritaki Churna; Abhayarishta; Castor Oil (mild dose under guidance)',
        'Cough (Dry)': 'Sitopaladi Churna; Kantakari Avaleha; Vasavaleha; Licorice (Yashtimadhu) Decoction',
        'Dry Skin': 'Kumkumadi Taila; Nalpamaradi Taila; Shatadhouta Ghrita (topical moisturizing)',
        'Fatigue (Mild)': 'Chyawanprash; Ashwagandha Avaleha; Drakshasava; Shatavari Churna',
        'Hypertension (Educational Supportive)': 'Sarpagandha Vati (strict prescription); Brahmi Vati; Arjuna Ksheerapaka',
        'Indigestion': 'Trikatu Churna; Chitrakadi Vati; Hingwashtak Churna; Shankha Vati',
        'Insufficient Information': 'None recommended without clinical assessment',
        'Mild Headache': 'Brahmi Vati; Shirashooladi Vajra Ras; Pathyadi Kwatha; Ksheerabala Taila',
        'Mild Joint Pain': 'Yograj Guggulu; Shallaki (Boswellia); Dashamoola Kwatha; Mahanarayan Oil',
        'Muscle Soreness': 'Ashwagandharishta; Bala Taila; Nirgundi Taila (topical massage)',
        'Obesity (Supportive Context)': 'Medohar Guggulu; Triphala Guggulu; Varunadi Kwatha; Honey with lukewarm water',
        'Sleep Difficulty': 'Ashwagandha Churna with warm milk; Brahmi Vati; Tagara; Ksheerabala Oil (Shiroabhyanga)',
        'Sore Throat (Mild)': 'Khadiradi Vati; Yashtimadhu (Licorice) Lozenges; Turmeric-Salt Gargle; Sitopaladi Churna',
        'Stress (Mild)': 'Brahmi Vati; Ashwagandha Churna; Saraswatarishta; Shankhpushpi Syrup',
        'Type 2 Diabetes (Educational Supportive)': 'Chandraprabha Vati; Nisha Amalaki; Vasant Kusumakar Ras; Jamun Seed Powder',
    }

    knowledge_base = {}

    for cond in ayu_df['condition_name'].unique():
        ayu_rows = ayu_df[ayu_df['condition_name'] == cond]
        row_ayu = ayu_rows.iloc[0]

        # Exact mapped Modern Medicine condition
        med_target_name = CONDITION_MAP_AYU_TO_MED.get(cond, cond)
        med_match = med_df[med_df['condition_name'] == med_target_name]
        if len(med_match) == 0:
            med_match = med_df[med_df['condition_name'].str.lower().str.contains(cond.lower()[:6], regex=False, na=False)]
        row_med = med_match.iloc[0] if len(med_match) > 0 else None

        dosha = str(row_ayu.get('dosha_association', 'Not clearly established'))
        if dosha == 'nan' or not dosha:
            dosha = 'Tridosha / Individualized'

        # Ayurvedic formulations: fallback to authentic classical formulations if dataset had placeholder
        dataset_formulation = str(row_ayu.get('traditional_formulations', '')).strip()
        if not dataset_formulation or 'guidance required' in dataset_formulation.lower() or dataset_formulation == 'nan':
            formulations_val = CLASSICAL_AYURVEDIC_FORMULATIONS.get(cond, dataset_formulation or 'Classical formulation under Vaidya guidance')
        else:
            formulations_val = dataset_formulation

        knowledge_base[cond] = {
            'condition_name': cond,
            'category': str(row_ayu.get('condition_category', 'General Health')),
            'dosha_association': dosha,
            'description': str(row_ayu.get('description', '')),
            'common_symptoms': [s.strip() for s in str(row_ayu.get('common_symptoms', '')).split(';') if s.strip()],
            'ayurvedic_perspective': str(row_ayu.get('ayurvedic_perspective', '')),
            'ayurvedic_herbs': str(row_ayu.get('ayurvedic_herbs', '')),
            'herb_purpose': str(row_ayu.get('herb_purpose', '')),
            'traditional_formulations': formulations_val,
            'ayurvedic_home_remedies': str(row_ayu.get('ayurvedic_remedies', '')),
            'recommended_diet': str(row_ayu.get('recommended_diet', '')),
            'foods_to_consider': str(row_ayu.get('foods_to_consider', '')),
            'foods_to_limit': str(row_ayu.get('foods_to_limit', '')),
            'lifestyle_recommendations': str(row_ayu.get('lifestyle_recommendations', '')),
            'yoga_pranayama': str(row_ayu.get('yoga_pranayama', '')),
            'stress_management': str(row_ayu.get('stress_management', '')),
            'sleep_recommendations': str(row_ayu.get('sleep_recommendations', '')),
            'red_flag_symptoms': str(row_ayu.get('red_flag_symptoms', '')),
            'when_to_seek_medical_help': str(row_ayu.get('when_to_seek_medical_help', '')),
            'professional_care_required': bool(row_ayu.get('professional_care_required', False)),
            'evidence_level': str(row_ayu.get('evidence_level', 'traditional_use')),
            'modern_medical_context': str(row_ayu.get('modern_medical_context', '')) or (
                str(row_med.get('treatment_overview', '')) if row_med is not None else ''
            ),
            'suggested_medicines': str(row_med.get('example_generic_medicines', '')) if row_med is not None else 'Symptomatic therapy under medical advice',
            'medicine_class': str(row_med.get('medicine_class', '')) if row_med is not None else 'Clinical supportive care',
            'medicine_purpose': str(row_med.get('medicine_purpose', '')) if row_med is not None else 'Symptom relief & management',
            'prescription_required': bool(row_med.get('prescription_required', False)) if row_med is not None else False,
            'common_side_effects': str(row_med.get('common_side_effects', '')) if row_med is not None else 'Minor GI upset or drowsiness possible',
            'medicine_precautions': str(row_med.get('precautions', '')) if row_med is not None else 'Consult doctor or pharmacist before use',
            'diagnostic_tests': str(row_med.get('diagnostic_tests', 'Clinical evaluation')) if row_med is not None else 'Clinical evaluation',
            'supportive_care': str(row_med.get('supportive_care', 'Adequate rest and hydration')) if row_med is not None else 'Adequate rest and hydration'
        }

    # Extract all unique symptom keywords for frontend search and suggestion tags
    all_keywords = set()
    for kw_str in ayu_df['symptom_keywords'].dropna():
        for k in kw_str.split(';'):
            k_clean = k.strip()
            if len(k_clean) > 2 and k_clean.lower() != 'nan':
                all_keywords.add(k_clean)

    for cs_str in ayu_df['common_symptoms'].dropna():
        for c in cs_str.split(';'):
            c_clean = c.strip()
            if len(c_clean) > 2 and c_clean.lower() != 'nan':
                all_keywords.add(c_clean)

    sorted_keywords = sorted(list(all_keywords))
    print(f"Extracted {len(sorted_keywords)} symptom terms for user selection.")

    # 8. Save Artifacts
    artifacts_dir = os.path.join(os.path.dirname(os.path.abspath(__file__)), "artifacts")
    os.makedirs(artifacts_dir, exist_ok=True)

    model_path = os.path.join(artifacts_dir, "health_insights_model.joblib")
    joblib.dump(final_pipeline, model_path)
    print(f"Saved trained pipeline to: {model_path}")

    kb_path = os.path.join(artifacts_dir, "condition_knowledge_base.json")
    with open(kb_path, 'w', encoding='utf-8') as f:
        json.dump(knowledge_base, f, indent=2, ensure_ascii=False)
    print(f"Saved knowledge base to: {kb_path}")

    vocab_path = os.path.join(artifacts_dir, "symptoms_vocabulary.json")
    with open(vocab_path, 'w', encoding='utf-8') as f:
        json.dump({
            'symptoms': sorted_keywords,
            'age_groups': ['Young Adult (18-35)', 'General Adult (36-50)', 'Middle-aged (51-64)', 'Older Adult (65+)'],
            'condition_types': ['Acute (< 1 week)', 'Acute/Recurrent (Frequent flares)', 'Chronic (> 3 months)', 'Recurrent'],
            'severities': ['Mild (Manageable at home)', 'Mild-to-Moderate (Noticeable impact)', 'Moderate (Interferes with daily routine)']
        }, f, indent=2, ensure_ascii=False)
    print(f"Saved vocabulary to: {vocab_path}")

    metadata_path = os.path.join(artifacts_dir, "model_metadata.json")
    metadata = {
        'model_name': best_model_name,
        'algorithm': 'Logistic Regression with L2 Regularization & Balanced Class Weights',
        'train_samples': int(X_train.shape[0]),
        'test_samples': int(X_test.shape[0]),
        'num_classes': len(final_pipeline.classes_),
        'classes': list(final_pipeline.classes_),
        'features': ['symptom_text', 'age_group', 'condition_type', 'severity'],
        'evaluations': model_evaluations,
        'final_test_accuracy': float(accuracy_score(y_test, y_test_pred)),
        'final_test_weighted_f1': float(f1_score(y_test, y_test_pred, average='weighted', zero_division=0)),
        'classification_report_summary': final_report
    }
    with open(metadata_path, 'w', encoding='utf-8') as f:
        json.dump(metadata, f, indent=2, ensure_ascii=False)
    print(f"Saved metadata to: {metadata_path}")
    print("\nTraining complete and all artifacts successfully generated!")

if __name__ == "__main__":
    build_and_train()
