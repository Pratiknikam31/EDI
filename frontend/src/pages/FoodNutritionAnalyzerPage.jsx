// src/pages/FoodNutritionAnalyzerPage.jsx
import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Header } from '../components/layout/Header';
import navLinks from '../data/navLinks';
import DNAHelixBackground from '../components/features/DNAHelixBackground';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import api from '../utils/api';

const EXAMPLE_MEALS = [
  "2 chapatis, 1 bowl moong dal, steamed basmati rice, curd, and a banana",
  "1 plate vegetable poha with roasted peanuts, lemon, and a cup of masala chai",
  "3 steamed idlis with piping hot sambar, coconut chutney, and filter coffee",
  "Oatmeal cooked in almond milk with sliced apples, chia seeds, and honey",
  "Grilled chicken breast with steamed broccoli, quinoa, and olive oil salad",
];

const FoodNutritionAnalyzerPage = () => {
  const { user } = useAuth();
  const { t } = useLanguage();

  const [inputMode, setInputMode] = useState('text'); // 'text' | 'image'
  const [mealText, setMealText] = useState('');
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');
  const [savedSuccess, setSavedSuccess] = useState(false);

  const fileInputRef = useRef(null);

  const handleImageChange = (file) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setErrorMessage('Please select a valid image file (PNG, JPEG, WebP).');
      return;
    }
    // Limit to 8MB
    if (file.size > 8 * 1024 * 1024) {
      setErrorMessage('Image size exceeds 8MB limit. Please choose a smaller image.');
      return;
    }

    setErrorMessage('');
    const reader = new FileReader();
    reader.onload = () => {
      setSelectedImage(reader.result);
      setImagePreview(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleImageChange(e.dataTransfer.files[0]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    setSavedSuccess(false);

    if (inputMode === 'text' && !mealText.trim()) {
      setErrorMessage('Please describe the food items you consumed.');
      return;
    }

    if (inputMode === 'image' && !selectedImage) {
      setErrorMessage('Please upload an image of your meal.');
      return;
    }

    setAnalyzing(true);
    setAnalysis(null);

    try {
      const payload = {};
      if (inputMode === 'text' || mealText.trim()) {
        payload.text = mealText.trim();
      }
      if (inputMode === 'image' && selectedImage) {
        payload.image = selectedImage;
      }

      const response = await api.post('/wellness/food-analyze', payload);
      if (response.data && response.data.data) {
        setAnalysis(response.data.data);
      } else {
        throw new Error('Unable to generate analysis right now. Please try again.');
      }
    } catch (err) {
      console.error('Food analysis error:', err);
      const msg = err.response?.data?.message || 'Unable to analyze food right now. Please try again.';
      setErrorMessage(msg);
    } finally {
      setAnalyzing(false);
    }
  };

  const handleSaveToDailyLog = async () => {
    if (!analysis) return;
    try {
      // The meal was already automatically saved to meals array by the backend,
      // but let's also ensure a feedback indicator
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 4000);
    } catch (err) {
      console.warn('Could not save to daily log:', err);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-teal-50/20 to-emerald-50/30 text-slate-800">
      <Header logoSrc="/AyuCare_Logo.png" navItems={navLinks} logoHeight="h-10" />

      <div className="relative overflow-hidden py-10">
        <DNAHelixBackground />

        <div className="relative z-10 container-medical mx-auto px-4 max-w-4xl">
          {/* Breadcrumb Navigation */}
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-6">
            <Link to="/wellness" className="hover:text-teal-700 transition-colors">
              AI Wellness
            </Link>
            <span>/</span>
            <span className="text-teal-800 font-bold">Food & Nutrition Analyzer</span>
          </div>

          {/* Page Title */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-bold uppercase tracking-wider mb-3 shadow-xs">
              <span>🥗</span>
              Intelligent Ahara & Macro Analysis
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight font-sans">
              AI Food & <span className="bg-gradient-to-r from-teal-700 via-teal-600 to-emerald-600 bg-clip-text text-transparent">Nutrition Analyzer</span>
            </h1>
            <p className="mt-3 text-sm md:text-base text-slate-600 max-w-xl mx-auto">
              Describe your meal or snap a photo. Receive structured calorie and macro estimates, nutritional observations, and personalized Ayurvedic guidance.
            </p>
          </div>

          {/* User Context Badge */}
          <div className="bg-white/85 backdrop-blur-md rounded-2xl border border-slate-200/80 p-4 mb-8 flex flex-wrap items-center justify-between gap-3 shadow-xs">
            <div className="flex items-center gap-3">
              <span className="text-lg">🌿</span>
              <p className="text-xs text-slate-600 font-medium">
                Analysis personalized for <span className="font-bold text-slate-800">{user?.username || 'User'}</span>
                {user?.bodyType && <> • Dosha: <span className="font-semibold text-teal-700">{user.bodyType}</span></>}
                {user?.diet && <> • Diet: <span className="font-semibold text-slate-700">{user.diet}</span></>}
              </p>
            </div>
            <Link to="/profile" className="text-xs font-bold text-teal-700 hover:text-teal-900 transition-colors">
              Update Profile Details →
            </Link>
          </div>

          {/* Input Card */}
          <div className="bg-white rounded-3xl border border-slate-200 shadow-md p-6 sm:p-8 mb-8">
            {/* Input Mode Toggle */}
            <div className="flex bg-slate-100 p-1.5 rounded-2xl max-w-md mx-auto mb-6">
              <button
                type="button"
                onClick={() => setInputMode('text')}
                className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                  inputMode === 'text'
                    ? 'bg-white text-teal-800 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                <span>Text Meal Input</span>
              </button>
              <button
                type="button"
                onClick={() => setInputMode('image')}
                className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                  inputMode === 'image'
                    ? 'bg-white text-teal-800 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                <span>Food Image Upload</span>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {inputMode === 'text' ? (
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                    What did you eat?
                  </label>
                  <textarea
                    rows="3"
                    value={mealText}
                    onChange={(e) => setMealText(e.target.value)}
                    placeholder="e.g. 2 whole wheat chapatis, 1 bowl yellow dal, steamed rice, fresh curd, and an apple"
                    className="w-full p-4 rounded-2xl border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none text-sm text-slate-800 placeholder-slate-400 resize-none transition-all"
                  />

                  {/* Quick Examples */}
                  <div className="mt-3">
                    <p className="text-[11px] font-bold text-slate-500 mb-1.5">Try an example:</p>
                    <div className="flex flex-wrap gap-1.5">
                      {EXAMPLE_MEALS.map((ex, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setMealText(ex)}
                          className="text-[11px] bg-slate-100 hover:bg-teal-50 hover:text-teal-800 text-slate-600 px-3 py-1 rounded-full border border-slate-200 transition-colors text-left truncate max-w-xs"
                        >
                          {ex}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                    Upload Meal Image
                  </label>

                  <div
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={handleDrop}
                    onClick={() => fileInputRef.current?.click()}
                    className="border-2 border-dashed border-slate-300 hover:border-teal-500 rounded-2xl p-6 text-center cursor-pointer transition-colors bg-slate-50/50 hover:bg-teal-50/20"
                  >
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleImageChange(e.target.files?.[0])}
                      className="hidden"
                    />

                    {imagePreview ? (
                      <div className="flex flex-col items-center">
                        <img
                          src={imagePreview}
                          alt="Meal Preview"
                          className="max-h-60 rounded-xl object-contain shadow-md mb-3"
                        />
                        <p className="text-xs text-teal-700 font-semibold">
                          Click or drag another image to replace
                        </p>
                      </div>
                    ) : (
                      <div className="py-4">
                        <div className="w-12 h-12 mx-auto rounded-full bg-teal-100 text-teal-700 flex items-center justify-center text-xl mb-3">
                          📷
                        </div>
                        <p className="text-sm font-bold text-slate-800">
                          Click to upload or drag & drop food photo
                        </p>
                        <p className="text-xs text-slate-400 mt-1">
                          Supports PNG, JPG, WebP up to 8MB
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Optional text caption for the image */}
                  <div className="mt-4">
                    <label className="block text-xs font-medium text-slate-600 mb-1">
                      Optional meal notes or quantities:
                    </label>
                    <input
                      type="text"
                      value={mealText}
                      onChange={(e) => setMealText(e.target.value)}
                      placeholder="e.g. Lunch with homemade ghee, without sugar"
                      className="w-full px-4 py-2 rounded-xl border border-slate-200 text-xs focus:border-teal-500 outline-none"
                    />
                  </div>
                </div>
              )}

              {errorMessage && (
                <div className="p-3.5 bg-rose-50 border border-rose-200 rounded-xl text-xs font-medium text-rose-700 flex items-center gap-2">
                  <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" /></svg>
                  <span>{errorMessage}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={analyzing}
                className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-teal-600 to-emerald-600 text-white font-bold text-sm shadow-button hover:shadow-glow-sm transform active:scale-98 transition-all flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {analyzing ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                    </svg>
                    <span>Analyzing Ingredients & Nutritional Density...</span>
                  </>
                ) : (
                  <>
                    <span>Analyze Nutrition & Wellness</span>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Results Display */}
          {analysis && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
              {/* Main Analysis Card */}
              <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden">
                {/* Header Banner */}
                <div className="bg-gradient-to-r from-teal-700 via-teal-600 to-emerald-600 p-6 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white/20 text-white backdrop-blur-xs">
                      Analysis Results
                    </span>
                    <h2 className="text-xl font-bold mt-1 font-sans">
                      Estimated Nutritional & Wellness Breakdown
                    </h2>
                    <p className="text-xs text-teal-100 mt-0.5">
                      Meal Balance: <span className="font-bold underline">{analysis.mealBalance}</span>
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={handleSaveToDailyLog}
                      className="px-4 py-2 bg-white text-teal-800 hover:bg-teal-50 rounded-xl text-xs font-bold shadow-sm transition-colors flex items-center gap-1.5"
                    >
                      <span>{savedSuccess ? '✓ Saved to Log' : '📥 Logged to Today'}</span>
                    </button>
                  </div>
                </div>

                <div className="p-6 sm:p-8 space-y-6">
                  {/* Identified Food Items */}
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
                      Detected / Identified Foods
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {analysis.foods.map((food, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1.5 rounded-full bg-slate-100 text-slate-800 text-xs font-bold border border-slate-200 flex items-center gap-1.5"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-teal-500" />
                          {food}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Macro Cards Grid */}
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                      Estimated Nutritional Values
                    </h3>
                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                      <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200/80 text-center">
                        <p className="text-[11px] font-bold text-amber-700 uppercase tracking-wide">Calories</p>
                        <p className="text-2xl font-extrabold text-amber-900 mt-1">~{analysis.calories}</p>
                        <p className="text-[10px] text-amber-600 font-medium">kcal</p>
                      </div>

                      <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-200/80 text-center">
                        <p className="text-[11px] font-bold text-blue-700 uppercase tracking-wide">Protein</p>
                        <p className="text-2xl font-extrabold text-blue-900 mt-1">~{analysis.protein}g</p>
                        <p className="text-[10px] text-blue-600 font-medium">Muscle & tissue</p>
                      </div>

                      <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200/80 text-center">
                        <p className="text-[11px] font-bold text-emerald-700 uppercase tracking-wide">Carbs</p>
                        <p className="text-2xl font-extrabold text-emerald-900 mt-1">~{analysis.carbs}g</p>
                        <p className="text-[10px] text-emerald-600 font-medium">Daily energy</p>
                      </div>

                      <div className="p-4 rounded-2xl bg-purple-50/70 border border-purple-200/80 text-center">
                        <p className="text-[11px] font-bold text-purple-700 uppercase tracking-wide">Fats</p>
                        <p className="text-2xl font-extrabold text-purple-900 mt-1">~{analysis.fat}g</p>
                        <p className="text-[10px] text-purple-600 font-medium">Lipids & Satiety</p>
                      </div>

                      <div className="col-span-2 sm:col-span-1 p-4 rounded-2xl bg-teal-50/70 border border-teal-200/80 text-center">
                        <p className="text-[11px] font-bold text-teal-700 uppercase tracking-wide">Fiber</p>
                        <p className="text-2xl font-extrabold text-teal-900 mt-1">~{analysis.fiber}g</p>
                        <p className="text-[10px] text-teal-600 font-medium">Gut & digestion</p>
                      </div>
                    </div>
                  </div>

                  {/* Observations & Suggestions 2-Col */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                    {/* General Nutritional Observations */}
                    <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-3 flex items-center gap-2">
                        <span>🔍</span> Nutritional Observations
                      </h3>
                      <ul className="space-y-2.5">
                        {analysis.observations.map((obs, idx) => (
                          <li key={idx} className="text-xs text-slate-700 flex items-start gap-2">
                            <span className="text-teal-600 font-bold">•</span>
                            <span>{obs}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Suggestions for Improvement */}
                    <div className="p-5 rounded-2xl bg-teal-50/50 border border-teal-200/60">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-teal-900 mb-3 flex items-center gap-2">
                        <span>💡</span> Suggestions for Improvement
                      </h3>
                      <ul className="space-y-2.5">
                        {analysis.suggestions.map((sug, idx) => (
                          <li key={idx} className="text-xs text-slate-700 flex items-start gap-2">
                            <span className="text-teal-600 font-bold">✓</span>
                            <span>{sug}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Personalized Dosha & Goals Recommendations */}
                  {analysis.personalizedRecommendations && analysis.personalizedRecommendations.length > 0 && (
                    <div className="p-5 rounded-2xl bg-gradient-to-r from-emerald-50/70 via-teal-50/50 to-slate-50 border border-emerald-200/80">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-900 mb-2.5 flex items-center gap-2">
                        <span>🌿</span> Personalized Constitutional Guidance ({user?.bodyType || 'Holistic'})
                      </h3>
                      <ul className="space-y-2">
                        {analysis.personalizedRecommendations.map((rec, idx) => (
                          <li key={idx} className="text-xs text-slate-700 flex items-start gap-2">
                            <span className="text-emerald-600 font-bold">➤</span>
                            <span>{rec}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Disclaimer */}
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-slate-500 text-[11px] leading-relaxed flex items-start gap-2.5">
                    <span className="text-sm">⚠️</span>
                    <div>
                      <p className="font-semibold text-slate-600 mb-0.5">Important Medical & Nutritional Notice:</p>
                      <p>{analysis.disclaimer || "Nutrition values from image analysis are ESTIMATES, not exact clinical measurements. This tool provides general wellness guidance and does not diagnose disease or food allergies."}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FoodNutritionAnalyzerPage;
