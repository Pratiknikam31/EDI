// src/pages/AIHealthReportPage.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Header } from '../components/layout/Header';
import navLinks from '../data/navLinks';
import DNAHelixBackground from '../components/features/DNAHelixBackground';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import api from '../utils/api';

const AIHealthReportPage = () => {
  const { user } = useAuth();
  const { t } = useLanguage();

  const [reportData, setReportData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    fetchReportData();
  }, []);

  const fetchReportData = async () => {
    setLoading(true);
    try {
      const res = await api.get('/wellness/report-data');
      if (res.data && res.data.data) {
        setReportData(res.data.data);
      }
    } catch (err) {
      console.error('Failed to fetch report data:', err);
      setErrorMessage('Unable to load health report data right now.');
    } finally {
      setLoading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const assessment = reportData?.assessment;
  const wellnessPlan = reportData?.wellnessPlan;
  const recentMeals = reportData?.recentMeals || [];
  const trackedStats = reportData?.trackedStats || {};
  const userData = reportData?.user || user;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 print:bg-white print:text-black">
      {/* Hide header on print */}
      <div className="print:hidden">
        <Header logoSrc="/AyuCare_Logo.png" navItems={navLinks} logoHeight="h-10" />
      </div>

      <div className="relative overflow-hidden py-10 print:py-0">
        <div className="print:hidden">
          <DNAHelixBackground />
        </div>

        <div className="relative z-10 container-medical mx-auto px-4 max-w-4xl print:max-w-none print:px-0">
          {/* Breadcrumbs & Action Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 print:hidden">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
              <Link to="/wellness" className="hover:text-teal-700 transition-colors">
                AI Wellness
              </Link>
              <span>/</span>
              <span className="text-teal-800 font-bold">AI Health & Wellness Report</span>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={handlePrint}
                className="px-5 py-2.5 bg-gradient-to-r from-indigo-600 to-teal-600 hover:from-indigo-700 hover:to-teal-700 text-white rounded-xl text-xs font-bold shadow-md hover:shadow-lg transition-all flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" /></svg>
                <span>Download PDF Report</span>
              </button>
            </div>
          </div>

          {loading ? (
            <div className="py-20 text-center">
              <div className="inline-block animate-spin w-8 h-8 border-4 border-teal-500 border-t-transparent rounded-full mb-3" />
              <p className="text-sm font-semibold text-slate-600">Compiling your comprehensive wellness report...</p>
            </div>
          ) : (
            <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden print:border-none print:shadow-none print:rounded-none">
              {/* Report Header */}
              <div className="bg-gradient-to-r from-slate-900 via-teal-950 to-slate-900 text-white p-8 print:bg-white print:text-black print:border-b-2 print:border-slate-800 print:p-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-2xl print:hidden">🌿</span>
                      <h1 className="text-2xl font-black tracking-tight font-sans text-white print:text-black">
                        AyuCare Comprehensive Health & Wellness Report
                      </h1>
                    </div>
                    <p className="text-xs text-teal-200 print:text-slate-600 font-medium">
                      Integrative Ayurvedic Profile • Lifestyle Assessment • Nutritional Synthesis
                    </p>
                  </div>
                  <div className="text-left sm:text-right text-xs text-slate-300 print:text-slate-600">
                    <p className="font-bold text-white print:text-black">Report Date:</p>
                    <p>{new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                    <p className="text-[10px] text-teal-300 print:text-slate-500 mt-0.5">ID: AYU-{user?._id ? String(user._id).substring(0, 8).toUpperCase() : 'REPORT'}</p>
                  </div>
                </div>
              </div>

              {/* Report Body: 10 Standard Sections */}
              <div className="p-6 sm:p-10 space-y-8 print:p-4 print:space-y-6">

                {/* 1. User Overview */}
                <section>
                  <div className="flex items-center gap-2 pb-2 mb-4 border-b border-slate-200">
                    <span className="text-sm font-bold text-teal-700 bg-teal-50 px-2 py-0.5 rounded-md">1</span>
                    <h2 className="text-base font-bold text-slate-900 font-sans">User Overview</h2>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
                    <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/60">
                      <p className="text-slate-500 text-[10px] uppercase font-bold">Full Name</p>
                      <p className="font-bold text-slate-800 mt-0.5">{userData?.username || 'User'}</p>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/60">
                      <p className="text-slate-500 text-[10px] uppercase font-bold">Email</p>
                      <p className="font-bold text-slate-800 mt-0.5 truncate">{userData?.email || 'N/A'}</p>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/60">
                      <p className="text-slate-500 text-[10px] uppercase font-bold">Age / Gender</p>
                      <p className="font-bold text-slate-800 mt-0.5">
                        {userData?.age ? `${userData.age} yrs` : 'N/A'} • {userData?.gender || 'N/A'}
                      </p>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/60">
                      <p className="text-slate-500 text-[10px] uppercase font-bold">Weight / Height</p>
                      <p className="font-bold text-slate-800 mt-0.5">
                        {userData?.weight ? `${userData.weight} kg` : 'N/A'} • {userData?.height ? `${userData.height} cm` : 'N/A'}
                      </p>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/60">
                      <p className="text-slate-500 text-[10px] uppercase font-bold">Ayurvedic Constitution</p>
                      <p className="font-bold text-teal-700 mt-0.5">{userData?.bodyType || 'Not assessed yet'}</p>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/60">
                      <p className="text-slate-500 text-[10px] uppercase font-bold">Dietary Preference</p>
                      <p className="font-bold text-slate-800 mt-0.5">{userData?.diet || 'Standard'}</p>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/60">
                      <p className="text-slate-500 text-[10px] uppercase font-bold">Activity Level</p>
                      <p className="font-bold text-slate-800 mt-0.5">{userData?.activityLevel || 'Not specified'}</p>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/60">
                      <p className="text-slate-500 text-[10px] uppercase font-bold">Primary Goal</p>
                      <p className="font-bold text-slate-800 mt-0.5 truncate">{userData?.healthGoals || 'General Balance'}</p>
                    </div>
                  </div>
                </section>

                {/* 2. Assessment Summary */}
                <section>
                  <div className="flex items-center gap-2 pb-2 mb-4 border-b border-slate-200">
                    <span className="text-sm font-bold text-teal-700 bg-teal-50 px-2 py-0.5 rounded-md">2</span>
                    <h2 className="text-base font-bold text-slate-900 font-sans">Assessment Summary</h2>
                  </div>
                  {assessment ? (
                    <div className="p-4 bg-teal-50/50 rounded-2xl border border-teal-200/70 text-xs space-y-2">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-bold text-slate-800 text-sm">
                            Lifestyle Evaluation Score: <span className="text-teal-800 font-extrabold">{assessment.overallScore}/100</span>
                          </p>
                          <p className="text-slate-600 mt-0.5">Rating: <span className="font-semibold">{assessment.overallConcern}</span></p>
                        </div>
                        <span className="text-[11px] text-slate-500">
                          {assessment.calculatedAt ? new Date(assessment.calculatedAt).toLocaleDateString() : ''}
                        </span>
                      </div>
                      {assessment.aiInterpretation?.summary && (
                        <p className="text-slate-700 pt-2 border-t border-teal-100 italic">
                          "{assessment.aiInterpretation.summary}"
                        </p>
                      )}
                    </div>
                  ) : (
                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 text-xs text-slate-500 italic">
                      Not enough data available. (Complete the AI Health Risk Assessment to populate this section).
                    </div>
                  )}
                </section>

                {/* 3. Wellness Indicators */}
                <section>
                  <div className="flex items-center gap-2 pb-2 mb-4 border-b border-slate-200">
                    <span className="text-sm font-bold text-teal-700 bg-teal-50 px-2 py-0.5 rounded-md">3</span>
                    <h2 className="text-base font-bold text-slate-900 font-sans">Wellness Indicators</h2>
                  </div>
                  {assessment?.categories ? (
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                      {Object.entries(assessment.categories).map(([key, cat]) => (
                        <div key={key} className="p-3 bg-slate-50 rounded-xl border border-slate-200/60">
                          <p className="text-slate-500 font-bold uppercase text-[10px]">{cat.shortName || key}</p>
                          <p className="font-extrabold text-slate-900 text-sm mt-0.5">{cat.score}/100</p>
                          <p className="text-[11px] text-slate-600 truncate">{cat.selectedOption || cat.concern?.shortLabel}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 text-xs text-slate-500 italic">
                      Not enough data available.
                    </div>
                  )}
                </section>

                {/* 4. Nutrition Summary */}
                <section>
                  <div className="flex items-center gap-2 pb-2 mb-4 border-b border-slate-200">
                    <span className="text-sm font-bold text-teal-700 bg-teal-50 px-2 py-0.5 rounded-md">4</span>
                    <h2 className="text-base font-bold text-slate-900 font-sans">Nutrition Summary</h2>
                  </div>
                  {recentMeals.length > 0 ? (
                    <div className="space-y-2">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                        {recentMeals.map((meal, idx) => (
                          <div key={idx} className="p-3 bg-slate-50 rounded-xl border border-slate-200/70">
                            <div className="flex justify-between font-bold text-slate-800">
                              <span className="truncate max-w-[180px]">{meal.foodName}</span>
                              <span className="text-teal-700">~{meal.calories} kcal</span>
                            </div>
                            <p className="text-[11px] text-slate-500 mt-1">
                              Protein: {meal.protein}g • Carbs: {meal.carbs}g • Fat: {meal.fat}g • Fiber: {meal.fiber}g
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 text-xs text-slate-500 italic">
                      Not enough data available. (Use the AI Food & Nutrition Analyzer to record meals).
                    </div>
                  )}
                </section>

                {/* 5. Personalized Wellness Plan */}
                <section>
                  <div className="flex items-center gap-2 pb-2 mb-4 border-b border-slate-200">
                    <span className="text-sm font-bold text-teal-700 bg-teal-50 px-2 py-0.5 rounded-md">5</span>
                    <h2 className="text-base font-bold text-slate-900 font-sans">Personalized Wellness Plan Routine</h2>
                  </div>
                  {wellnessPlan?.dailyPlan ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                      <div className="p-3.5 bg-amber-50/40 rounded-xl border border-amber-200/60">
                        <p className="font-bold text-amber-900">🌅 Morning ({wellnessPlan.dailyPlan.morning?.timeRange})</p>
                        <p className="text-slate-700 mt-1">Hydration: {wellnessPlan.dailyPlan.morning?.hydration}</p>
                        <p className="text-slate-700 mt-0.5">Breakfast: {wellnessPlan.dailyPlan.morning?.breakfastSuggestion}</p>
                      </div>
                      <div className="p-3.5 bg-teal-50/40 rounded-xl border border-teal-200/60">
                        <p className="font-bold text-teal-900">☀️ Afternoon ({wellnessPlan.dailyPlan.afternoon?.timeRange})</p>
                        <p className="text-slate-700 mt-1">Lunch: {wellnessPlan.dailyPlan.afternoon?.lunchSuggestion}</p>
                        <p className="text-slate-700 mt-0.5">Activity: {wellnessPlan.dailyPlan.afternoon?.activity}</p>
                      </div>
                      <div className="p-3.5 bg-orange-50/40 rounded-xl border border-orange-200/60">
                        <p className="font-bold text-orange-900">🌇 Evening ({wellnessPlan.dailyPlan.evening?.timeRange})</p>
                        <p className="text-slate-700 mt-1">Snack: {wellnessPlan.dailyPlan.evening?.snackSuggestion}</p>
                        <p className="text-slate-700 mt-0.5">Movement: {wellnessPlan.dailyPlan.evening?.activity}</p>
                      </div>
                      <div className="p-3.5 bg-indigo-50/40 rounded-xl border border-indigo-200/60">
                        <p className="font-bold text-indigo-900">🌙 Night ({wellnessPlan.dailyPlan.night?.timeRange})</p>
                        <p className="text-slate-700 mt-1">Dinner: {wellnessPlan.dailyPlan.night?.dinnerSuggestion}</p>
                        <p className="text-slate-700 mt-0.5">Sleep: {wellnessPlan.dailyPlan.night?.sleepRoutine}</p>
                      </div>
                    </div>
                  ) : (
                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 text-xs text-slate-500 italic">
                      Not enough data available. (Generate your plan from the Personalized Wellness Plan section).
                    </div>
                  )}
                </section>

                {/* 6. Progress Summary */}
                <section>
                  <div className="flex items-center gap-2 pb-2 mb-4 border-b border-slate-200">
                    <span className="text-sm font-bold text-teal-700 bg-teal-50 px-2 py-0.5 rounded-md">6</span>
                    <h2 className="text-base font-bold text-slate-900 font-sans">Progress Summary</h2>
                  </div>
                  {trackedStats?.recentDays > 0 ? (
                    <div className="grid grid-cols-3 gap-4 text-center text-xs">
                      <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                        <p className="text-slate-500 text-[10px] uppercase font-bold">Avg Hydration</p>
                        <p className="font-extrabold text-teal-800 text-base mt-0.5">
                          {trackedStats.avgWater !== null ? `${trackedStats.avgWater} L/day` : 'N/A'}
                        </p>
                      </div>
                      <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                        <p className="text-slate-500 text-[10px] uppercase font-bold">Avg Sleep</p>
                        <p className="font-extrabold text-indigo-800 text-base mt-0.5">
                          {trackedStats.avgSleep !== null ? `${trackedStats.avgSleep} hrs` : 'N/A'}
                        </p>
                      </div>
                      <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                        <p className="text-slate-500 text-[10px] uppercase font-bold">Activity Logged</p>
                        <p className="font-extrabold text-emerald-800 text-base mt-0.5">
                          {trackedStats.totalActivityMinutes || 0} mins
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 text-xs text-slate-500 italic">
                      Not enough data available. (Log daily tracking on your Profile dashboard).
                    </div>
                  )}
                </section>

                {/* 7. AI Recommendations */}
                <section>
                  <div className="flex items-center gap-2 pb-2 mb-4 border-b border-slate-200">
                    <span className="text-sm font-bold text-teal-700 bg-teal-50 px-2 py-0.5 rounded-md">7</span>
                    <h2 className="text-base font-bold text-slate-900 font-sans">AI Recommendations</h2>
                  </div>
                  {assessment?.aiInterpretation?.recommendations && assessment.aiInterpretation.recommendations.length > 0 ? (
                    <ul className="space-y-2 text-xs text-slate-700">
                      {assessment.aiInterpretation.recommendations.map((rec, idx) => (
                        <li key={idx} className="flex items-start gap-2 p-2.5 bg-slate-50 rounded-xl border border-slate-200/60">
                          <span className="text-teal-600 font-bold">✓</span>
                          <span>{rec}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 text-xs text-slate-500 italic">
                      Not enough data available.
                    </div>
                  )}
                </section>

                {/* 8. Areas to Improve */}
                <section>
                  <div className="flex items-center gap-2 pb-2 mb-4 border-b border-slate-200">
                    <span className="text-sm font-bold text-teal-700 bg-teal-50 px-2 py-0.5 rounded-md">8</span>
                    <h2 className="text-base font-bold text-slate-900 font-sans">Areas to Improve</h2>
                  </div>
                  {assessment?.aiInterpretation?.areasToImprove && assessment.aiInterpretation.areasToImprove.length > 0 ? (
                    <ul className="space-y-2 text-xs text-slate-700">
                      {assessment.aiInterpretation.areasToImprove.map((area, idx) => (
                        <li key={idx} className="flex items-start gap-2 p-2.5 bg-amber-50/50 rounded-xl border border-amber-200/60">
                          <span className="text-amber-600 font-bold">⚡</span>
                          <span>{area}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 text-xs text-slate-500 italic">
                      All monitored lifestyle markers are within favorable ranges.
                    </div>
                  )}
                </section>

                {/* 9. Suggested Next Steps */}
                <section>
                  <div className="flex items-center gap-2 pb-2 mb-4 border-b border-slate-200">
                    <span className="text-sm font-bold text-teal-700 bg-teal-50 px-2 py-0.5 rounded-md">9</span>
                    <h2 className="text-base font-bold text-slate-900 font-sans">Suggested Next Steps</h2>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                    <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/60">
                      <p className="font-bold text-slate-800">1. Daily Habit Sync</p>
                      <p className="text-slate-600 text-[11px] mt-1">
                        Track water and sleep consistency daily on your dashboard.
                      </p>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/60">
                      <p className="font-bold text-slate-800">2. Dosha Harmony</p>
                      <p className="text-slate-600 text-[11px] mt-1">
                        Incorporate warm, freshly cooked meals suited to your constitution.
                      </p>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/60">
                      <p className="font-bold text-slate-800">3. Monthly Re-assessment</p>
                      <p className="text-slate-600 text-[11px] mt-1">
                        Retake the Health Risk Assessment every 30 days to observe your trend.
                      </p>
                    </div>
                  </div>
                </section>

                {/* 10. Safety / Medical Disclaimer */}
                <section className="pt-4 border-t-2 border-slate-100">
                  <div className="flex items-center gap-2 pb-2 mb-3">
                    <span className="text-sm font-bold text-rose-700 bg-rose-50 px-2 py-0.5 rounded-md">10</span>
                    <h2 className="text-sm font-bold text-slate-900 font-sans">Safety & Medical Disclaimer</h2>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-slate-600 text-[11px] leading-relaxed">
                    <p className="font-bold text-slate-800 mb-1">Notice to User and Healthcare Providers:</p>
                    <p>
                      This report is generated by AyuCare for informational, educational, and holistic wellness lifestyle support purposes only. It is not a clinical medical diagnostic tool, treatment prescription, or substitute for professional medical evaluation. If you experience severe, persistent, or acute symptoms, please consult a licensed medical doctor or qualified Ayurvedic healthcare practitioner immediately. Do not discontinue or alter prescribed medications based solely on automated wellness assessments.
                    </p>
                  </div>
                </section>

              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AIHealthReportPage;
