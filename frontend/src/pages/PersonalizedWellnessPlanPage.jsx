// src/pages/PersonalizedWellnessPlanPage.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Header } from '../components/layout/Header';
import navLinks from '../data/navLinks';
import DNAHelixBackground from '../components/features/DNAHelixBackground';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import api from '../utils/api';

const PersonalizedWellnessPlanPage = () => {
  const { user, updateProfile } = useAuth();
  const { t } = useLanguage();

  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [showMissingModal, setShowMissingModal] = useState(false);

  // Form state for missing profile fields
  const [profileForm, setProfileForm] = useState({
    bodyType: user?.bodyType || '',
    diet: user?.diet || '',
    activityLevel: user?.activityLevel || '',
    healthGoals: user?.healthGoals || '',
    age: user?.age || '',
    weight: user?.weight || '',
    height: user?.height || '',
  });

  const missingFields = [];
  if (!user?.bodyType) missingFields.push('Ayurvedic Dosha');
  if (!user?.diet) missingFields.push('Dietary Preference');
  if (!user?.healthGoals) missingFields.push('Wellness Goal');

  useEffect(() => {
    fetchSavedPlan();
  }, []);

  const fetchSavedPlan = async () => {
    setLoading(true);
    try {
      const response = await api.get('/wellness/plan');
      if (response.data && response.data.data) {
        setPlan(response.data.data);
      }
    } catch (err) {
      console.warn('Could not fetch saved plan:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleGeneratePlan = async () => {
    setGenerating(true);
    setErrorMessage('');
    try {
      const response = await api.post('/wellness/plan', {});
      if (response.data && response.data.data) {
        setPlan(response.data.data);
      } else {
        throw new Error('Unable to generate plan right now.');
      }
    } catch (err) {
      console.error('Plan generation failed:', err);
      setErrorMessage(err.response?.data?.message || 'Unable to generate your wellness plan. Please try again.');
    } finally {
      setGenerating(false);
    }
  };

  const handleSaveMissingProfile = async (e) => {
    e.preventDefault();
    try {
      const res = await updateProfile(profileForm);
      if (res.success) {
        setShowMissingModal(false);
        // Automatically trigger plan generation now that profile is enriched
        handleGeneratePlan();
      }
    } catch (err) {
      console.error('Failed to update profile:', err);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-teal-50/20 to-emerald-50/30 text-slate-800">
      <Header logoSrc="/AyuCare_Logo.png" navItems={navLinks} logoHeight="h-10" />

      <div className="relative overflow-hidden py-10">
        <DNAHelixBackground />

        <div className="relative z-10 container-medical mx-auto px-4 max-w-5xl">
          {/* Breadcrumbs */}
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-6">
            <Link to="/wellness" className="hover:text-teal-700 transition-colors">
              AI Wellness
            </Link>
            <span>/</span>
            <span className="text-teal-800 font-bold">Personalized Wellness Plan</span>
          </div>

          {/* Page Header */}
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-bold uppercase tracking-wider mb-3 shadow-xs">
              <span>☀️</span>
              Ayurvedic Dinacharya & Daily Routine
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight font-sans">
              Personalized <span className="bg-gradient-to-r from-amber-600 via-teal-600 to-emerald-600 bg-clip-text text-transparent">Wellness Plan</span>
            </h1>
            <p className="mt-3 text-sm md:text-base text-slate-600 max-w-2xl mx-auto">
              Dynamically synthesized from your constitution, assessment scores, dietary preferences, and lifestyle goals.
            </p>
          </div>

          {/* User Profile Overview & Completeness Card */}
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 mb-8">
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 pb-6 border-b border-slate-100">
              <div className="flex items-center space-x-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-teal-500 to-emerald-600 text-white flex items-center justify-center font-bold text-xl shadow-md">
                  {user?.username?.charAt(0).toUpperCase() || 'U'}
                </div>
                <div>
                  <h2 className="text-lg font-bold text-slate-900 leading-tight">
                    {user?.username || 'Wellness Plan'}
                  </h2>
                  <p className="text-xs text-slate-500 mt-1">
                    {user?.age ? `${user.age} yrs` : 'Age: N/A'} • {user?.gender || 'Gender: N/A'} • {user?.weight ? `${user.weight}kg` : ''} {user?.height ? `• ${user.height}cm` : ''}
                  </p>
                </div>
              </div>

              {/* Badges */}
              <div className="flex flex-wrap items-center gap-2">
                <div className="px-3 py-1.5 rounded-xl bg-teal-50 border border-teal-200/80 text-teal-800 text-xs font-bold">
                  🌿 Dosha: {user?.bodyType || 'Not determined'}
                </div>
                <div className="px-3 py-1.5 rounded-xl bg-slate-100 border border-slate-200 text-slate-700 text-xs font-bold">
                  🥗 Diet: {user?.diet || 'Standard'}
                </div>
                {user?.latestHealthRiskAssessment && (
                  <div className="px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
                    🛡️ Assessment: {user.latestHealthRiskAssessment.overallScore}/100
                  </div>
                )}
              </div>
            </div>

            {/* Missing Info Prompt */}
            {missingFields.length > 0 && (
              <div className="mt-5 p-4 rounded-2xl bg-amber-50/80 border border-amber-200/90 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div className="flex items-start gap-2.5">
                  <span className="text-lg">💡</span>
                  <div>
                    <p className="text-xs font-bold text-amber-900">
                      Enhance your plan precision by completing missing profile fields:
                    </p>
                    <p className="text-[11px] text-amber-700 mt-0.5">
                      Missing: {missingFields.join(', ')}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowMissingModal(true)}
                  className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-bold transition-colors whitespace-nowrap"
                >
                  Complete Missing Info
                </button>
              </div>
            )}

            {/* Action Row */}
            <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-xs text-slate-500">
                {plan?.generatedAt
                  ? `Plan last generated on ${new Date(plan.generatedAt).toLocaleDateString()} at ${new Date(plan.generatedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`
                  : 'Ready to generate your dynamic daily routine.'}
              </p>

              <button
                type="button"
                onClick={handleGeneratePlan}
                disabled={generating}
                className="w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-teal-600 to-emerald-600 text-white font-bold text-xs rounded-xl shadow-button hover:shadow-glow-sm transform active:scale-98 transition-all flex items-center justify-center gap-2 disabled:opacity-60"
              >
                {generating ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                    </svg>
                    <span>Generating Personalized Plan...</span>
                  </>
                ) : (
                  <>
                    <span>{plan ? '🔄 Regenerate Plan' : '⚡ Generate My Wellness Plan'}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {errorMessage && (
            <div className="mb-8 p-4 bg-rose-50 border border-rose-200 rounded-2xl text-xs text-rose-700 font-medium flex items-center gap-2">
              <span>⚠️</span>
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Loading Initial State */}
          {loading && (
            <div className="py-20 text-center">
              <div className="inline-block animate-spin w-8 h-8 border-4 border-teal-500 border-t-transparent rounded-full mb-3" />
              <p className="text-sm font-semibold text-slate-600">Loading your wellness plan...</p>
            </div>
          )}

          {/* Plan Display */}
          {!loading && plan && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              {/* Daily Schedule - 4 Time Blocks */}
              <div>
                <h2 className="text-xl font-bold text-slate-900 mb-4 font-sans flex items-center gap-2">
                  <span className="text-teal-600">⏱️</span>
                  Daily Routine (Dinacharya)
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Morning Block */}
                  <div className="bg-white rounded-3xl border border-amber-200/80 shadow-sm p-6 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-28 h-28 bg-amber-100/40 rounded-full blur-2xl" />
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2.5">
                        <span className="text-2xl">🌅</span>
                        <h3 className="text-base font-bold text-slate-900">Morning</h3>
                      </div>
                      <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-amber-50 text-amber-800 border border-amber-200">
                        {plan.dailyPlan?.morning?.timeRange || '06:00 - 08:30'}
                      </span>
                    </div>

                    <div className="space-y-3.5 text-xs text-slate-700">
                      <div className="p-3 bg-amber-50/40 rounded-xl border border-amber-100">
                        <p className="font-bold text-amber-900 mb-0.5">💧 Hydration:</p>
                        <p>{plan.dailyPlan?.morning?.hydration || 'Warm water with lemon'}</p>
                      </div>
                      <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/60">
                        <p className="font-bold text-slate-900 mb-0.5">🧘 Morning Activity / Yoga:</p>
                        <p>{plan.dailyPlan?.morning?.activity || 'Surya Namaskar & Pranayama'}</p>
                      </div>
                      <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/60">
                        <p className="font-bold text-slate-900 mb-0.5">🥣 Breakfast Suggestion:</p>
                        <p>{plan.dailyPlan?.morning?.breakfastSuggestion || 'Warm oatmeal with soaked nuts'}</p>
                      </div>
                    </div>
                  </div>

                  {/* Afternoon Block */}
                  <div className="bg-white rounded-3xl border border-teal-200/80 shadow-sm p-6 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-28 h-28 bg-teal-100/40 rounded-full blur-2xl" />
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2.5">
                        <span className="text-2xl">☀️</span>
                        <h3 className="text-base font-bold text-slate-900">Afternoon</h3>
                      </div>
                      <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-teal-50 text-teal-800 border border-teal-200">
                        {plan.dailyPlan?.afternoon?.timeRange || '12:00 - 14:00'}
                      </span>
                    </div>

                    <div className="space-y-3.5 text-xs text-slate-700">
                      <div className="p-3 bg-teal-50/40 rounded-xl border border-teal-100">
                        <p className="font-bold text-teal-900 mb-0.5">🍲 Primary Lunch Suggestion:</p>
                        <p>{plan.dailyPlan?.afternoon?.lunchSuggestion || 'Whole wheat chapatis, dal, and fresh vegetables'}</p>
                      </div>
                      <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/60">
                        <p className="font-bold text-slate-900 mb-0.5">💧 Hydration:</p>
                        <p>{plan.dailyPlan?.afternoon?.hydration || 'Room temperature water 30 mins after meal'}</p>
                      </div>
                      <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/60">
                        <p className="font-bold text-slate-900 mb-0.5">🚶 Activity:</p>
                        <p>{plan.dailyPlan?.afternoon?.activity || '100 steps stroll (Shatapawali)'}</p>
                      </div>
                    </div>
                  </div>

                  {/* Evening Block */}
                  <div className="bg-white rounded-3xl border border-orange-200/80 shadow-sm p-6 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-28 h-28 bg-orange-100/40 rounded-full blur-2xl" />
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2.5">
                        <span className="text-2xl">🌇</span>
                        <h3 className="text-base font-bold text-slate-900">Evening</h3>
                      </div>
                      <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-orange-50 text-orange-800 border border-orange-200">
                        {plan.dailyPlan?.evening?.timeRange || '17:00 - 18:30'}
                      </span>
                    </div>

                    <div className="space-y-3.5 text-xs text-slate-700">
                      <div className="p-3 bg-orange-50/40 rounded-xl border border-orange-100">
                        <p className="font-bold text-orange-900 mb-0.5">☕ Snack Suggestion:</p>
                        <p>{plan.dailyPlan?.evening?.snackSuggestion || 'Herbal ginger-tulsi tea with roasted makhanas'}</p>
                      </div>
                      <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/60">
                        <p className="font-bold text-slate-900 mb-0.5">🌿 Exercise / Relaxation:</p>
                        <p>{plan.dailyPlan?.evening?.activity || 'Gentle evening stroll or restorative stretches'}</p>
                      </div>
                    </div>
                  </div>

                  {/* Night Block */}
                  <div className="bg-white rounded-3xl border border-indigo-200/80 shadow-sm p-6 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-28 h-28 bg-indigo-100/40 rounded-full blur-2xl" />
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2.5">
                        <span className="text-2xl">🌙</span>
                        <h3 className="text-base font-bold text-slate-900">Night</h3>
                      </div>
                      <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-indigo-50 text-indigo-800 border border-indigo-200">
                        {plan.dailyPlan?.night?.timeRange || '19:30 - 22:30'}
                      </span>
                    </div>

                    <div className="space-y-3.5 text-xs text-slate-700">
                      <div className="p-3 bg-indigo-50/40 rounded-xl border border-indigo-100">
                        <p className="font-bold text-indigo-900 mb-0.5">🥣 Light Dinner Suggestion:</p>
                        <p>{plan.dailyPlan?.night?.dinnerSuggestion || 'Warm vegetable soup or light khichdi'}</p>
                      </div>
                      <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/60">
                        <p className="font-bold text-slate-900 mb-0.5">📖 Relaxation & Wind-down:</p>
                        <p>{plan.dailyPlan?.night?.relaxation || 'Digital detox 45 mins before bed'}</p>
                      </div>
                      <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/60">
                        <p className="font-bold text-slate-900 mb-0.5">🛌 Sleep Routine:</p>
                        <p>{plan.dailyPlan?.night?.sleepRoutine || 'Sleep by 22:30 for restorative circadian rhythm'}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Weekly Goals Card */}
              <div className="bg-white rounded-3xl border border-slate-200 shadow-md p-6 sm:p-8">
                <h2 className="text-xl font-bold text-slate-900 mb-4 font-sans flex items-center gap-2">
                  <span className="text-emerald-600">🎯</span>
                  Actionable Weekly Goals
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-200/80">
                    <p className="text-xs font-bold text-emerald-900 uppercase tracking-wide flex items-center gap-1.5">
                      <span>🥗</span> Nutrition Goal
                    </p>
                    <p className="text-xs text-slate-700 mt-2 leading-relaxed font-medium">
                      {plan.weeklyGoals?.nutritionGoal || 'Incorporate fresh colorful greens and seasonal fruit daily.'}
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-blue-50/60 border border-blue-200/80">
                    <p className="text-xs font-bold text-blue-900 uppercase tracking-wide flex items-center gap-1.5">
                      <span>🏃</span> Activity Goal
                    </p>
                    <p className="text-xs text-slate-700 mt-2 leading-relaxed font-medium">
                      {plan.weeklyGoals?.activityGoal || '150 minutes of moderate activity or yoga sessions.'}
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-cyan-50/60 border border-cyan-200/80">
                    <p className="text-xs font-bold text-cyan-900 uppercase tracking-wide flex items-center gap-1.5">
                      <span>💧</span> Hydration Goal
                    </p>
                    <p className="text-xs text-slate-700 mt-2 leading-relaxed font-medium">
                      {plan.weeklyGoals?.hydrationGoal || 'Drink 2.0 to 2.5 Liters of water daily.'}
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-purple-50/60 border border-purple-200/80">
                    <p className="text-xs font-bold text-purple-900 uppercase tracking-wide flex items-center gap-1.5">
                      <span>💤</span> Sleep Goal
                    </p>
                    <p className="text-xs text-slate-700 mt-2 leading-relaxed font-medium">
                      {plan.weeklyGoals?.sleepGoal || 'Consistent 7–8 hours bedtime routine.'}
                    </p>
                  </div>

                  <div className="sm:col-span-2 lg:col-span-2 p-4 rounded-2xl bg-amber-50/60 border border-amber-200/80">
                    <p className="text-xs font-bold text-amber-900 uppercase tracking-wide flex items-center gap-1.5">
                      <span>🌿</span> Holistic Wellness Goal
                    </p>
                    <p className="text-xs text-slate-700 mt-2 leading-relaxed font-medium">
                      {plan.weeklyGoals?.wellnessGoal || `Honor your body constitution (${user?.bodyType || 'balance'}) with peaceful awareness.`}
                    </p>
                  </div>
                </div>

                {plan.ayurvedicGuidance && (
                  <div className="mt-6 p-4 rounded-2xl bg-teal-50 border border-teal-200 text-teal-900 text-xs flex items-start gap-2.5">
                    <span className="text-base">📜</span>
                    <p className="leading-relaxed">{plan.ayurvedicGuidance}</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Missing Fields Modal Drawer */}
          {showMissingModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs animate-in fade-in duration-200">
              <div className="bg-white rounded-3xl shadow-2xl max-w-lg w-full p-6 sm:p-8 border border-slate-200">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-bold text-slate-900">Complete Wellness Profile Details</h3>
                  <button
                    onClick={() => setShowMissingModal(false)}
                    className="p-1 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600"
                  >
                    ✕
                  </button>
                </div>
                <p className="text-xs text-slate-600 mb-6">
                  Fill in these details to automatically personalize your daily Ayurvedic schedule.
                </p>

                <form onSubmit={handleSaveMissingProfile} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Ayurvedic Body Type (Dosha)</label>
                    <select
                      value={profileForm.bodyType}
                      onChange={(e) => setProfileForm({ ...profileForm, bodyType: e.target.value })}
                      className="w-full p-2.5 rounded-xl border border-slate-200 text-xs focus:border-teal-500 outline-none"
                    >
                      <option value="">Not Sure (Or take Dosha Quiz)</option>
                      <option value="Vata">Vata (Air & Space)</option>
                      <option value="Pitta">Pitta (Fire & Water)</option>
                      <option value="Kapha">Kapha (Earth & Water)</option>
                      <option value="Vata-Pitta">Vata-Pitta Dual</option>
                      <option value="Pitta-Kapha">Pitta-Kapha Dual</option>
                      <option value="Tri-Dosha">Tri-Dosha Balanced</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Dietary Preference</label>
                    <select
                      value={profileForm.diet}
                      onChange={(e) => setProfileForm({ ...profileForm, diet: e.target.value })}
                      className="w-full p-2.5 rounded-xl border border-slate-200 text-xs focus:border-teal-500 outline-none"
                    >
                      <option value="">Select Diet</option>
                      <option value="Vegetarian">Vegetarian</option>
                      <option value="Vegan">Vegan</option>
                      <option value="Non-Vegetarian">Non-Vegetarian</option>
                      <option value="Pescatarian">Pescatarian</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Primary Wellness Goal</label>
                    <input
                      type="text"
                      value={profileForm.healthGoals}
                      onChange={(e) => setProfileForm({ ...profileForm, healthGoals: e.target.value })}
                      placeholder="e.g. Better digestion, stress reduction, sustained energy"
                      className="w-full p-2.5 rounded-xl border border-slate-200 text-xs focus:border-teal-500 outline-none"
                    />
                  </div>

                  <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => setShowMissingModal(false)}
                      className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2 bg-gradient-to-r from-teal-600 to-emerald-600 text-white rounded-xl text-xs font-bold shadow-sm"
                    >
                      Save & Generate Plan
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PersonalizedWellnessPlanPage;
