// src/pages/HealthRiskAssessmentPage.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Header } from '../components/layout/Header';
import navLinks from '../data/navLinks';
import DNAHelixBackground from '../components/features/DNAHelixBackground';
import { PrimaryButton, SecondaryButton, AyurvedaButton } from '../components/common/Button';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import api from '../utils/api';

const GOAL_OPTIONS = [
  { id: 'vitality', label: 'General Vitality & Energy', icon: '⚡' },
  { id: 'stress', label: 'Stress Reduction & Better Sleep', icon: '🧘' },
  { id: 'fitness', label: 'Weight Management & Physical Fitness', icon: '🏃' },
  { id: 'ayurveda', label: 'Holistic Ayurvedic Balance', icon: '🌿' },
  { id: 'digestion', label: 'Digestive Health & Regular Nutrition', icon: '🥗' },
];

const SLEEP_OPTIONS = [
  { value: 'less-than-5', label: 'Less than 5 hours', subtitle: 'Chronic deficit' },
  { value: '5-6', label: '5–6 hours', subtitle: 'Slightly below optimal' },
  { value: '6-7', label: '6–7 hours', subtitle: 'Moderate rest' },
  { value: '7-9', label: '7–9 hours', subtitle: 'Optimal restorative sleep' },
  { value: 'more-than-9', label: 'More than 9 hours', subtitle: 'Extended sleep' },
];

const EXERCISE_OPTIONS = [
  { value: 'rarely', label: 'Rarely', subtitle: 'Minimal exercise' },
  { value: '1-2', label: '1–2 days / week', subtitle: 'Occasional light activity' },
  { value: '3-4', label: '3–4 days / week', subtitle: 'Regular active routine' },
  { value: '5-plus', label: '5+ days / week', subtitle: 'Highly active' },
];

const WATER_OPTIONS = [
  { value: 'less-than-1', label: 'Less than 1 L', subtitle: 'Low hydration' },
  { value: '1-2', label: '1–2 L', subtitle: 'Moderate hydration' },
  { value: '2-3', label: '2–3 L', subtitle: 'Recommended baseline' },
  { value: 'more-than-3', label: 'More than 3 L', subtitle: 'High fluid intake' },
];

const SEDENTARY_OPTIONS = [
  { value: 'less-than-3', label: 'Less than 3 hours', subtitle: 'Very active / mobile' },
  { value: '3-5', label: '3–5 hours', subtitle: 'Balanced daily movement' },
  { value: '5-8', label: '5–8 hours', subtitle: 'Moderate sitting time' },
  { value: 'more-than-8', label: 'More than 8 hours', subtitle: 'Prolonged sitting' },
];

const FRUIT_VEGGIE_OPTIONS = [
  { value: 'rarely', label: 'Rarely', subtitle: 'Infrequent intake' },
  { value: 'sometimes', label: 'Sometimes', subtitle: '2-3 days a week' },
  { value: 'most-days', label: 'Most days', subtitle: '4-6 days a week' },
  { value: 'daily', label: 'Daily', subtitle: 'Every day' },
];

const MEAL_REGULARITY_OPTIONS = [
  { value: 'very-irregular', label: 'Very irregular', subtitle: 'Unpredictable timings' },
  { value: 'somewhat-irregular', label: 'Somewhat irregular', subtitle: 'Frequent skipping' },
  { value: 'mostly-regular', label: 'Mostly regular', subtitle: 'Consistent with minor shifts' },
  { value: 'very-regular', label: 'Very regular', subtitle: 'Consistent daily schedule' },
];

const STRESS_OPTIONS = [
  { value: 'very-low', label: 'Very low', subtitle: 'Calm and relaxed' },
  { value: 'low', label: 'Low', subtitle: 'Easily manageable' },
  { value: 'moderate', label: 'Moderate', subtitle: 'Occasional pressure' },
  { value: 'high', label: 'High', subtitle: 'Frequent persistent tension' },
  { value: 'very-high', label: 'Very high', subtitle: 'Constant severe stress' },
];

const ENERGY_OPTIONS = [
  { value: 'very-low', label: 'Very low', subtitle: 'Frequent fatigue / exhaustion' },
  { value: 'low', label: 'Low', subtitle: 'Sluggish throughout the day' },
  { value: 'moderate', label: 'Moderate', subtitle: 'Steady with afternoon dips' },
  { value: 'good', label: 'Good', subtitle: 'Consistent daily vitality' },
  { value: 'very-good', label: 'Very good', subtitle: 'High stamina & clarity' },
];

const HealthRiskAssessmentPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { t } = useLanguage();

  const [mode, setMode] = useState('landing'); // 'landing' | 'wizard'
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loadingStage, setLoadingStage] = useState(0);
  const [errorMessage, setErrorMessage] = useState('');
  const [validationErrors, setValidationErrors] = useState({});
  const [hasSavedResult, setHasSavedResult] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    age: user?.age ? String(user.age) : '',
    height: user?.height ? String(user.height) : '',
    weight: user?.weight ? String(user.weight) : '',
    healthGoal: user?.healthGoals || 'General Vitality & Energy',
    sleepHours: '7-9',
    exerciseFrequency: '3-4',
    waterIntake: '2-3',
    sedentaryHours: '3-5',
    fruitVeggieFrequency: 'most-days',
    mealRegularity: 'mostly-regular',
    stressLevel: 'moderate',
    energyLevel: 'good',
    healthConcerns: '',
    noConcerns: false,
  });

  useEffect(() => {
    // Check if a saved assessment already exists in localStorage
    const cached = localStorage.getItem('ayu_latest_health_risk_assessment');
    if (cached) {
      setHasSavedResult(true);
    }
  }, []);

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
    // Clear validation error when field is updated
    if (validationErrors[field]) {
      setValidationErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const validateStep = (step) => {
    const errors = {};
    if (step === 1) {
      const ageNum = Number(formData.age);
      const heightNum = Number(formData.height);
      const weightNum = Number(formData.weight);

      if (!formData.age || isNaN(ageNum) || ageNum < 13 || ageNum > 120) {
        errors.age = 'Please enter a valid age between 13 and 120.';
      }
      if (!formData.height || isNaN(heightNum) || heightNum < 50 || heightNum > 280) {
        errors.height = 'Please enter a reasonable height between 50 and 280 cm.';
      }
      if (!formData.weight || isNaN(weightNum) || weightNum < 20 || weightNum > 350) {
        errors.weight = 'Please enter a valid weight between 20 and 350 kg.';
      }
      if (!formData.healthGoal) {
        errors.healthGoal = 'Please select a primary health goal.';
      }
    }
    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleNextStep = () => {
    if (validateStep(currentStep)) {
      setErrorMessage('');
      setCurrentStep((prev) => Math.min(prev + 1, 4));
      window.scrollTo({ top: 120, behavior: 'smooth' });
    }
  };

  const handlePrevStep = () => {
    setErrorMessage('');
    setCurrentStep((prev) => Math.max(prev - 1, 1));
    window.scrollTo({ top: 120, behavior: 'smooth' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateStep(currentStep)) return;

    setIsSubmitting(true);
    setErrorMessage('');
    setLoadingStage(0);

    // Multi-stage loading experience animation
    const stageTimer1 = setTimeout(() => setLoadingStage(1), 700);
    const stageTimer2 = setTimeout(() => setLoadingStage(2), 1600);

    try {
      const payload = {
        ...formData,
        age: Number(formData.age),
        height: Number(formData.height),
        weight: Number(formData.weight),
        userDosha: user?.bodyType || null,
      };

      const response = await api.post('/health-risk-assessment', payload);
      const assessmentResult = response.data?.data;

      if (!assessmentResult) {
        throw new Error('Assessment failed to calculate. Please try again.');
      }

      // Store in localStorage for fast reload and cross-page access
      localStorage.setItem('ayu_latest_health_risk_assessment', JSON.stringify(assessmentResult));

      // Small delay so user visually sees the final checkmark
      setTimeout(() => {
        setIsSubmitting(false);
        navigate('/health-risk-assessment/result', {
          state: { assessmentResult },
        });
      }, 900);
    } catch (err) {
      clearTimeout(stageTimer1);
      clearTimeout(stageTimer2);
      setIsSubmitting(false);
      const msg = err.response?.data?.message || err.message || 'Failed to analyze wellness profile.';
      setErrorMessage(msg);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col selection:bg-teal-100 selection:text-teal-900">
      <Header logoSrc="/AyuCare_Logo.png" navItems={navLinks} logoHeight="h-10" />

      {/* Loading Overlay */}
      {isSubmitting && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-md transition-opacity">
          <div className="bg-white rounded-3xl p-8 max-w-md w-full mx-4 shadow-2xl border border-slate-100 text-center animate-in fade-in zoom-in-95 duration-300">
            <div className="w-16 h-16 mx-auto mb-6 relative">
              <div className="absolute inset-0 rounded-full border-4 border-teal-100 animate-pulse" />
              <div className="absolute inset-0 rounded-full border-4 border-t-teal-600 animate-spin" />
              <div className="absolute inset-0 flex items-center justify-center text-2xl">
                🛡️
              </div>
            </div>

            <h3 className="text-xl font-bold text-slate-800 mb-2 font-rajdhani">
              Analyzing Your Wellness Profile
            </h3>
            <p className="text-xs text-slate-500 mb-6">
              Our deterministic health engine & AI companion are synthesizing your lifestyle habits.
            </p>

            <div className="space-y-3 text-left max-w-xs mx-auto text-xs font-semibold">
              <div className={`flex items-center gap-3 transition-colors ${loadingStage >= 0 ? 'text-teal-700' : 'text-slate-400'}`}>
                <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs ${loadingStage >= 0 ? 'bg-teal-100 text-teal-700' : 'bg-slate-100'}`}>
                  ✓
                </span>
                <span>Reviewing your lifestyle responses</span>
              </div>
              <div className={`flex items-center gap-3 transition-colors ${loadingStage >= 1 ? 'text-teal-700' : 'text-slate-400'}`}>
                <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs ${loadingStage >= 1 ? 'bg-teal-100 text-teal-700' : 'bg-slate-100'}`}>
                  {loadingStage >= 1 ? '✓' : '•'}
                </span>
                <span>Calculating deterministic wellness factors</span>
              </div>
              <div className={`flex items-center gap-3 transition-colors ${loadingStage >= 2 ? 'text-teal-700' : 'text-slate-400'}`}>
                <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs ${loadingStage >= 2 ? 'bg-teal-100 text-teal-700' : 'bg-slate-100'}`}>
                  {loadingStage >= 2 ? '⏳' : '•'}
                </span>
                <span>Synthesizing personalized AI insights</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Container */}
      <div className="relative flex-1 overflow-hidden py-10 md:py-16">
        <DNAHelixBackground className="opacity-15" />

        <div className="container-medical relative z-10 max-w-4xl mx-auto px-4">
          {/* LANDING PAGE VIEW */}
          {mode === 'landing' && (
            <div className="animate-in fade-in slide-in-from-bottom-3 duration-500">
              {/* Header Badge */}
              <div className="text-center mb-10">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-teal-50 border border-teal-200/80 text-teal-800 text-xs font-bold uppercase tracking-wider mb-4 shadow-xs">
                  <span className="w-2 h-2 rounded-full bg-teal-500 animate-pulse" />
                  AI-Powered Lifestyle Screening
                </div>

                <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight font-rajdhani mb-4">
                  AI Health & Wellness Risk Assessment
                </h1>

                <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
                  "Understand your current lifestyle and wellness patterns with an AI-assisted assessment."
                </p>
              </div>

              {/* What We Evaluate Grid */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-card mb-8">
                <h2 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-6 flex items-center gap-2">
                  <span className="w-1.5 h-4 bg-teal-500 rounded-full" />
                  Comprehensive Lifestyle Areas Evaluated
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-8">
                  {[
                    { icon: '🌙', title: 'Sleep Quality', desc: 'Rest duration and restorative patterns' },
                    { icon: '🏃', title: 'Physical Activity', desc: 'Weekly exercise frequency and movement' },
                    { icon: '💧', title: 'Daily Hydration', desc: 'Fluid volume and cellular balance' },
                    { icon: '🥗', title: 'Nutrition & Meals', desc: 'Dietary rhythm, Agni, and plant intake' },
                    { icon: '🧘', title: 'Stress & Equilibrium', desc: 'Nervous system load and calm' },
                    { icon: '🪑', title: 'Sedentary Habits', desc: 'Daily sitting exposure and mobility' },
                    { icon: '⚡', title: 'General Wellbeing', desc: 'Daily stamina, clarity, and body balance' },
                  ].map((area, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3 p-4 rounded-2xl bg-slate-50/80 border border-slate-100 hover:border-teal-200 hover:bg-teal-50/30 transition-all duration-200 group"
                    >
                      <span className="text-2xl p-2 rounded-xl bg-white border border-slate-200/60 shadow-xs group-hover:scale-110 transition-transform">
                        {area.icon}
                      </span>
                      <div>
                        <h4 className="text-sm font-bold text-slate-800">{area.title}</h4>
                        <p className="text-xs text-slate-500 mt-0.5">{area.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6 border-t border-slate-100">
                  <AyurvedaButton
                    onClick={() => setMode('wizard')}
                    className="w-full sm:w-auto text-sm px-8 py-4 shadow-button hover:shadow-glow-sm"
                  >
                    <span>Start Assessment</span>
                    <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </AyurvedaButton>

                  {hasSavedResult && (
                    <Link to="/health-risk-assessment/result" className="w-full sm:w-auto">
                      <SecondaryButton className="w-full sm:w-auto text-sm px-6 py-4 border-slate-300 hover:border-teal-400">
                        <span>View Previous Result</span>
                        <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                        </svg>
                      </SecondaryButton>
                    </Link>
                  )}
                </div>
              </div>

              {/* Medical Disclaimer Banner */}
              <div className="bg-amber-50/80 border border-amber-200/80 rounded-2xl p-5 text-amber-900 text-xs sm:text-sm leading-relaxed flex items-start gap-3 shadow-xs">
                <span className="text-lg flex-shrink-0">⚠️</span>
                <div>
                  <strong className="font-semibold block mb-0.5">Wellness Screening Notice</strong>
                  This assessment provides general wellness information and is not a medical diagnosis. It does not replace advice from a qualified healthcare professional.
                </div>
              </div>
            </div>
          )}

          {/* WIZARD MODE */}
          {mode === 'wizard' && (
            <div className="bg-white rounded-3xl border border-slate-200/80 shadow-card p-6 sm:p-10 animate-in fade-in duration-300">
              {/* Wizard Header & Progress */}
              <div className="mb-8">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-3 py-1 rounded-full border border-teal-200/60">
                    Step {currentStep} of 4
                  </span>
                  <span className="text-xs font-medium text-slate-400">
                    {currentStep === 1 && 'Basic Information'}
                    {currentStep === 2 && 'Daily Lifestyle Patterns'}
                    {currentStep === 3 && 'Nutrition & Wellbeing'}
                    {currentStep === 4 && 'Health Context'}
                  </span>
                </div>

                {/* Progress Track */}
                <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-teal-500 to-emerald-500 h-full rounded-full transition-all duration-400 ease-out"
                    style={{ width: `${(currentStep / 4) * 100}%` }}
                  />
                </div>
              </div>

              {/* Error Message */}
              {errorMessage && (
                <div className="mb-6 p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs sm:text-sm flex items-center gap-2">
                  <span>⚠️</span>
                  <span>{errorMessage}</span>
                </div>
              )}

              {/* STEP 1: BASIC INFORMATION */}
              {currentStep === 1 && (
                <div className="space-y-6 animate-in fade-in duration-200">
                  <div className="border-b border-slate-100 pb-4">
                    <h3 className="text-xl font-extrabold text-slate-800 font-rajdhani">
                      Step 1 — Basic Information
                    </h3>
                    <p className="text-xs text-slate-500 mt-1">
                      Basic physiological indicators help calibrate your metabolic and wellness baseline.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                    {/* Age */}
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                        Age (Years) <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="number"
                        min="13"
                        max="120"
                        value={formData.age}
                        onChange={(e) => handleInputChange('age', e.target.value)}
                        placeholder="e.g. 28"
                        className={`w-full px-4 py-3 rounded-xl border text-sm font-medium focus:ring-2 focus:ring-teal-400 outline-none transition-all ${
                          validationErrors.age ? 'border-rose-400 bg-rose-50/40' : 'border-slate-200 bg-slate-50/50 focus:bg-white'
                        }`}
                      />
                      {validationErrors.age && (
                        <p className="text-[11px] font-medium text-rose-600 mt-1">{validationErrors.age}</p>
                      )}
                    </div>

                    {/* Height */}
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                        Height (cm) <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="number"
                        min="50"
                        max="280"
                        value={formData.height}
                        onChange={(e) => handleInputChange('height', e.target.value)}
                        placeholder="e.g. 172"
                        className={`w-full px-4 py-3 rounded-xl border text-sm font-medium focus:ring-2 focus:ring-teal-400 outline-none transition-all ${
                          validationErrors.height ? 'border-rose-400 bg-rose-50/40' : 'border-slate-200 bg-slate-50/50 focus:bg-white'
                        }`}
                      />
                      {validationErrors.height && (
                        <p className="text-[11px] font-medium text-rose-600 mt-1">{validationErrors.height}</p>
                      )}
                    </div>

                    {/* Weight */}
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                        Weight (kg) <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="number"
                        min="20"
                        max="350"
                        value={formData.weight}
                        onChange={(e) => handleInputChange('weight', e.target.value)}
                        placeholder="e.g. 68"
                        className={`w-full px-4 py-3 rounded-xl border text-sm font-medium focus:ring-2 focus:ring-teal-400 outline-none transition-all ${
                          validationErrors.weight ? 'border-rose-400 bg-rose-50/40' : 'border-slate-200 bg-slate-50/50 focus:bg-white'
                        }`}
                      />
                      {validationErrors.weight && (
                        <p className="text-[11px] font-medium text-rose-600 mt-1">{validationErrors.weight}</p>
                      )}
                    </div>
                  </div>

                  {/* Health Goal */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Primary Wellness Goal <span className="text-rose-500">*</span>
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {GOAL_OPTIONS.map((g) => {
                        const isSelected = formData.healthGoal === g.label;
                        return (
                          <button
                            type="button"
                            key={g.id}
                            onClick={() => handleInputChange('healthGoal', g.label)}
                            className={`p-3.5 rounded-2xl border text-left flex items-center gap-3 transition-all duration-200 ${
                              isSelected
                                ? 'bg-teal-50 border-teal-500 text-teal-900 shadow-sm'
                                : 'bg-white border-slate-200 text-slate-700 hover:border-teal-300 hover:bg-slate-50'
                            }`}
                          >
                            <span className="text-xl">{g.icon}</span>
                            <span className="text-xs font-semibold">{g.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 2: LIFESTYLE */}
              {currentStep === 2 && (
                <div className="space-y-8 animate-in fade-in duration-200">
                  <div className="border-b border-slate-100 pb-4">
                    <h3 className="text-xl font-extrabold text-slate-800 font-rajdhani">
                      Step 2 — Lifestyle & Activity
                    </h3>
                    <p className="text-xs text-slate-500 mt-1">
                      Assess your rest cycles, daily movement, hydration, and sitting habits.
                    </p>
                  </div>

                  {/* Q1: Sleep */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-3">
                      1. How many hours do you usually sleep? <span className="text-rose-500">*</span>
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {SLEEP_OPTIONS.map((opt) => {
                        const isSelected = formData.sleepHours === opt.value;
                        return (
                          <button
                            type="button"
                            key={opt.value}
                            onClick={() => handleInputChange('sleepHours', opt.value)}
                            className={`p-3.5 rounded-2xl border text-left transition-all duration-200 ${
                              isSelected
                                ? 'bg-teal-50 border-teal-500 text-teal-900 shadow-xs'
                                : 'bg-white border-slate-200 text-slate-700 hover:border-teal-300 hover:bg-slate-50'
                            }`}
                          >
                            <p className="text-xs font-bold">{opt.label}</p>
                            <p className="text-[10px] text-slate-400 mt-0.5">{opt.subtitle}</p>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Q2: Exercise */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-3">
                      2. How often do you exercise? <span className="text-rose-500">*</span>
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
                      {EXERCISE_OPTIONS.map((opt) => {
                        const isSelected = formData.exerciseFrequency === opt.value;
                        return (
                          <button
                            type="button"
                            key={opt.value}
                            onClick={() => handleInputChange('exerciseFrequency', opt.value)}
                            className={`p-3.5 rounded-2xl border text-left transition-all duration-200 ${
                              isSelected
                                ? 'bg-teal-50 border-teal-500 text-teal-900 shadow-xs'
                                : 'bg-white border-slate-200 text-slate-700 hover:border-teal-300 hover:bg-slate-50'
                            }`}
                          >
                            <p className="text-xs font-bold">{opt.label}</p>
                            <p className="text-[10px] text-slate-400 mt-0.5">{opt.subtitle}</p>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Q3: Water */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-3">
                      3. How much water do you usually drink? <span className="text-rose-500">*</span>
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
                      {WATER_OPTIONS.map((opt) => {
                        const isSelected = formData.waterIntake === opt.value;
                        return (
                          <button
                            type="button"
                            key={opt.value}
                            onClick={() => handleInputChange('waterIntake', opt.value)}
                            className={`p-3.5 rounded-2xl border text-left transition-all duration-200 ${
                              isSelected
                                ? 'bg-teal-50 border-teal-500 text-teal-900 shadow-xs'
                                : 'bg-white border-slate-200 text-slate-700 hover:border-teal-300 hover:bg-slate-50'
                            }`}
                          >
                            <p className="text-xs font-bold">{opt.label}</p>
                            <p className="text-[10px] text-slate-400 mt-0.5">{opt.subtitle}</p>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Q4: Sedentary */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-3">
                      4. How much time do you spend sitting / sedentary each day? <span className="text-rose-500">*</span>
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
                      {SEDENTARY_OPTIONS.map((opt) => {
                        const isSelected = formData.sedentaryHours === opt.value;
                        return (
                          <button
                            type="button"
                            key={opt.value}
                            onClick={() => handleInputChange('sedentaryHours', opt.value)}
                            className={`p-3.5 rounded-2xl border text-left transition-all duration-200 ${
                              isSelected
                                ? 'bg-teal-50 border-teal-500 text-teal-900 shadow-xs'
                                : 'bg-white border-slate-200 text-slate-700 hover:border-teal-300 hover:bg-slate-50'
                            }`}
                          >
                            <p className="text-xs font-bold">{opt.label}</p>
                            <p className="text-[10px] text-slate-400 mt-0.5">{opt.subtitle}</p>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 3: NUTRITION & WELLBEING */}
              {currentStep === 3 && (
                <div className="space-y-8 animate-in fade-in duration-200">
                  <div className="border-b border-slate-100 pb-4">
                    <h3 className="text-xl font-extrabold text-slate-800 font-rajdhani">
                      Step 3 — Nutrition & Wellbeing
                    </h3>
                    <p className="text-xs text-slate-500 mt-1">
                      Examine your dietary patterns, meal rhythm, daily stress load, and energy levels.
                    </p>
                  </div>

                  {/* Q1: Fruits & Veggies */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-3">
                      1. How often do you eat fruits and vegetables? <span className="text-rose-500">*</span>
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
                      {FRUIT_VEGGIE_OPTIONS.map((opt) => {
                        const isSelected = formData.fruitVeggieFrequency === opt.value;
                        return (
                          <button
                            type="button"
                            key={opt.value}
                            onClick={() => handleInputChange('fruitVeggieFrequency', opt.value)}
                            className={`p-3.5 rounded-2xl border text-left transition-all duration-200 ${
                              isSelected
                                ? 'bg-teal-50 border-teal-500 text-teal-900 shadow-xs'
                                : 'bg-white border-slate-200 text-slate-700 hover:border-teal-300 hover:bg-slate-50'
                            }`}
                          >
                            <p className="text-xs font-bold">{opt.label}</p>
                            <p className="text-[10px] text-slate-400 mt-0.5">{opt.subtitle}</p>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Q2: Meal Regularity */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-3">
                      2. How regular are your meals? <span className="text-rose-500">*</span>
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
                      {MEAL_REGULARITY_OPTIONS.map((opt) => {
                        const isSelected = formData.mealRegularity === opt.value;
                        return (
                          <button
                            type="button"
                            key={opt.value}
                            onClick={() => handleInputChange('mealRegularity', opt.value)}
                            className={`p-3.5 rounded-2xl border text-left transition-all duration-200 ${
                              isSelected
                                ? 'bg-teal-50 border-teal-500 text-teal-900 shadow-xs'
                                : 'bg-white border-slate-200 text-slate-700 hover:border-teal-300 hover:bg-slate-50'
                            }`}
                          >
                            <p className="text-xs font-bold">{opt.label}</p>
                            <p className="text-[10px] text-slate-400 mt-0.5">{opt.subtitle}</p>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Q3: Stress */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-3">
                      3. How would you describe your current stress level? <span className="text-rose-500">*</span>
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-5 gap-3">
                      {STRESS_OPTIONS.map((opt) => {
                        const isSelected = formData.stressLevel === opt.value;
                        return (
                          <button
                            type="button"
                            key={opt.value}
                            onClick={() => handleInputChange('stressLevel', opt.value)}
                            className={`p-3 rounded-2xl border text-left transition-all duration-200 ${
                              isSelected
                                ? 'bg-teal-50 border-teal-500 text-teal-900 shadow-xs'
                                : 'bg-white border-slate-200 text-slate-700 hover:border-teal-300 hover:bg-slate-50'
                            }`}
                          >
                            <p className="text-xs font-bold">{opt.label}</p>
                            <p className="text-[10px] text-slate-400 mt-0.5">{opt.subtitle}</p>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Q4: Energy */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-3">
                      4. How would you describe your general energy level? <span className="text-rose-500">*</span>
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-5 gap-3">
                      {ENERGY_OPTIONS.map((opt) => {
                        const isSelected = formData.energyLevel === opt.value;
                        return (
                          <button
                            type="button"
                            key={opt.value}
                            onClick={() => handleInputChange('energyLevel', opt.value)}
                            className={`p-3 rounded-2xl border text-left transition-all duration-200 ${
                              isSelected
                                ? 'bg-teal-50 border-teal-500 text-teal-900 shadow-xs'
                                : 'bg-white border-slate-200 text-slate-700 hover:border-teal-300 hover:bg-slate-50'
                            }`}
                          >
                            <p className="text-xs font-bold">{opt.label}</p>
                            <p className="text-[10px] text-slate-400 mt-0.5">{opt.subtitle}</p>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 4: HEALTH CONTEXT */}
              {currentStep === 4 && (
                <div className="space-y-6 animate-in fade-in duration-200">
                  <div className="border-b border-slate-100 pb-4">
                    <h3 className="text-xl font-extrabold text-slate-800 font-rajdhani">
                      Step 4 — Health Context & Symptoms
                    </h3>
                    <p className="text-xs text-slate-500 mt-1">
                      Optional context. We never force users to share medical info.
                    </p>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                        Are you currently experiencing any health concerns or symptoms?
                      </label>
                      <span className="text-[11px] font-bold text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">
                        Optional
                      </span>
                    </div>

                    <textarea
                      rows={3}
                      disabled={formData.noConcerns}
                      value={formData.healthConcerns}
                      onChange={(e) => handleInputChange('healthConcerns', e.target.value)}
                      placeholder={formData.noConcerns ? 'Marked as: No current concerns' : 'e.g., Occasional mild bloating after meals or feeling tired in afternoons...'}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-xs sm:text-sm font-medium focus:ring-2 focus:ring-teal-400 outline-none transition-all disabled:bg-slate-100 disabled:text-slate-400"
                    />

                    {/* Quick toggle: "No current concerns" */}
                    <div className="mt-3 flex items-center">
                      <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={formData.noConcerns}
                          onChange={(e) => {
                            const checked = e.target.checked;
                            handleInputChange('noConcerns', checked);
                            if (checked) {
                              handleInputChange('healthConcerns', '');
                            }
                          }}
                          className="w-4 h-4 text-teal-600 rounded border-slate-300 focus:ring-teal-500"
                        />
                        <span>No current concerns or symptoms</span>
                      </label>
                    </div>
                  </div>

                  {/* Safety Guidance Card */}
                  <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-200/80 text-blue-900 text-xs leading-relaxed flex items-start gap-3">
                    <span className="text-base flex-shrink-0">ℹ️</span>
                    <div>
                      <strong className="font-semibold block mb-0.5">Clinical Safety Reminder</strong>
                      If you are experiencing severe, sudden, or acute issues (such as chest discomfort, breathing difficulty, or extreme dizziness), please seek emergency medical evaluation immediately.
                    </div>
                  </div>
                </div>
              )}

              {/* Navigation Controls */}
              <div className="flex items-center justify-between pt-8 mt-8 border-t border-slate-100">
                {currentStep > 1 ? (
                  <SecondaryButton
                    onClick={handlePrevStep}
                    className="text-xs px-5 py-3"
                  >
                    ← Back
                  </SecondaryButton>
                ) : (
                  <button
                    type="button"
                    onClick={() => setMode('landing')}
                    className="text-xs font-semibold text-slate-500 hover:text-slate-700 px-4 py-2 rounded-lg"
                  >
                    ← Exit
                  </button>
                )}

                {currentStep < 4 ? (
                  <PrimaryButton
                    onClick={handleNextStep}
                    className="text-xs px-6 py-3 shadow-button"
                  >
                    <span>Continue</span>
                    <svg className="w-3.5 h-3.5 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                    </svg>
                  </PrimaryButton>
                ) : (
                  <AyurvedaButton
                    onClick={handleSubmit}
                    disabled={isSubmitting}
                    className="text-xs px-8 py-3.5 shadow-button disabled:opacity-50"
                  >
                    <span>Analyze My Wellness</span>
                    <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </AyurvedaButton>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HealthRiskAssessmentPage;
