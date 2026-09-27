// src/pages/WellnessHubPage.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Header } from '../components/layout/Header';
import navLinks from '../data/navLinks';
import DNAHelixBackground from '../components/features/DNAHelixBackground';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import api from '../utils/api';

const WellnessHubPage = () => {
  const { user } = useAuth();
  const { t } = useLanguage();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await api.get('/wellness/stats');
        if (response.data && response.data.data) {
          setStats(response.data.data);
        }
      } catch (err) {
        console.warn('Could not fetch wellness stats:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  const hasAssessment = Boolean(user?.latestHealthRiskAssessment);
  const hasDosha = Boolean(user?.bodyType);
  const hasPlan = Boolean(user?.wellnessPlan);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-teal-50/30 to-emerald-50/40 text-slate-800">
      <Header logoSrc="/AyuCare_Logo.png" navItems={navLinks} logoHeight="h-10" />

      <div className="relative overflow-hidden py-12">
        <DNAHelixBackground />

        <div className="relative z-10 container-medical mx-auto px-4 max-w-6xl">
          {/* Header Hero */}
          <div className="text-center mb-12 animate-in fade-in slide-in-from-top-4 duration-500">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-teal-100/80 border border-teal-200 text-teal-800 text-xs font-bold uppercase tracking-wider mb-4 shadow-xs">
              <span className="w-2 h-2 rounded-full bg-teal-500 animate-pulse" />
              AI Wellness Suite • Holistic Health
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight font-sans">
              Personalized <span className="bg-gradient-to-r from-teal-700 via-teal-600 to-emerald-600 bg-clip-text text-transparent">AI Wellness</span> Hub
            </h1>
            <p className="mt-4 text-base md:text-lg text-slate-600 max-w-2xl mx-auto font-normal">
              Harmonize ancient Ayurvedic wisdom (Dinacharya & Ahara) with modern AI nutrition analysis, dynamic wellness planning, and unified health reporting.
            </p>

            {/* Personalization Readiness Banner */}
            <div className="mt-8 max-w-3xl mx-auto bg-white/80 backdrop-blur-md rounded-2xl border border-slate-200/80 p-5 shadow-sm">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center space-x-3 text-left">
                  <div className="w-10 h-10 rounded-full bg-teal-50 border border-teal-200 flex items-center justify-center text-teal-700 font-bold">
                    {user?.username?.charAt(0).toUpperCase() || 'U'}
                  </div>
                  <div>
                    <h2 className="text-sm font-bold text-slate-900 leading-tight">
                      Personalization Profile: {user?.username || 'User'}
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {hasDosha ? `Constitution: ${user.bodyType}` : 'Dosha: Not assessed yet'} • {user?.diet ? `${user.diet} Diet` : 'Diet: Standard'}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs">
                  <span className={`px-2.5 py-1 rounded-full font-semibold border ${hasDosha ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-amber-50 text-amber-700 border-amber-200'}`}>
                    {hasDosha ? '✓ Dosha Known' : '○ No Dosha'}
                  </span>
                  <span className={`px-2.5 py-1 rounded-full font-semibold border ${hasAssessment ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-slate-100 text-slate-600 border-slate-200'}`}>
                    {hasAssessment ? '✓ Assessed' : '○ No Assessment'}
                  </span>
                  <Link
                    to="/profile"
                    className="px-3 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-full font-medium transition-colors"
                  >
                    Edit Profile →
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Feature Cards Grid (The 3 Core Features) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-14">
            {/* Feature 1: AI Food & Nutrition Analyzer */}
            <div className="group relative bg-white/90 backdrop-blur-md rounded-3xl border border-slate-200/90 hover:border-teal-300 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden p-7 hover:-translate-y-1">
              <div className="absolute -top-12 -right-12 w-36 h-36 bg-gradient-to-br from-emerald-100/60 to-teal-100/30 rounded-full blur-2xl group-hover:scale-125 transition-transform duration-500" />
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-teal-500 to-emerald-600 text-white flex items-center justify-center text-2xl shadow-md shadow-teal-500/20">
                    🥗
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-teal-50 text-teal-700 border border-teal-200">
                    Text + Image
                  </span>
                </div>
                <h2 className="text-xl font-bold text-slate-900 mb-2.5 font-sans group-hover:text-teal-700 transition-colors">
                  AI Food & Nutrition Analyzer
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed mb-6">
                  Input meals by text or upload a food photo. Receive instant estimated calories, macros, meal balance assessments, and Ayurvedic digestive insights.
                </p>
                <div className="space-y-2 mb-6">
                  <div className="flex items-center text-xs text-slate-600">
                    <svg className="w-4 h-4 mr-2 text-teal-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                    Calories, Protein, Carbs, Fats & Fiber
                  </div>
                  <div className="flex items-center text-xs text-slate-600">
                    <svg className="w-4 h-4 mr-2 text-teal-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                    Dosha-specific food compatibility
                  </div>
                  <div className="flex items-center text-xs text-slate-600">
                    <svg className="w-4 h-4 mr-2 text-teal-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                    Save analyzed meals directly to tracking log
                  </div>
                </div>
              </div>
              <Link
                to="/wellness/food-analyzer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-teal-600 to-emerald-600 text-white text-sm font-bold shadow-button hover:shadow-glow-sm transform active:scale-98 transition-all"
              >
                <span>Analyze Meal</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
              </Link>
            </div>

            {/* Feature 2: Personalized Wellness Plan */}
            <div className="group relative bg-white/90 backdrop-blur-md rounded-3xl border border-slate-200/90 hover:border-teal-300 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden p-7 hover:-translate-y-1">
              <div className="absolute -top-12 -right-12 w-36 h-36 bg-gradient-to-br from-amber-100/60 to-orange-100/30 rounded-full blur-2xl group-hover:scale-125 transition-transform duration-500" />
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 text-white flex items-center justify-center text-2xl shadow-md shadow-amber-500/20">
                    ☀️
                  </div>
                  <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider border ${hasPlan ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-amber-50 text-amber-700 border-amber-200'}`}>
                    {hasPlan ? 'Active Plan' : 'Ready To Generate'}
                  </span>
                </div>
                <h2 className="text-xl font-bold text-slate-900 mb-2.5 font-sans group-hover:text-amber-700 transition-colors">
                  Personalized Wellness Plan
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed mb-6">
                  A dynamic daily schedule (Morning, Afternoon, Evening, Night) and weekly targets derived automatically from your existing profile, assessment, and Dosha.
                </p>
                <div className="space-y-2 mb-6">
                  <div className="flex items-center text-xs text-slate-600">
                    <svg className="w-4 h-4 mr-2 text-amber-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                    Full daily biological rhythm (Dinacharya)
                  </div>
                  <div className="flex items-center text-xs text-slate-600">
                    <svg className="w-4 h-4 mr-2 text-amber-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                    Specific meal, hydration & yoga routines
                  </div>
                  <div className="flex items-center text-xs text-slate-600">
                    <svg className="w-4 h-4 mr-2 text-amber-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                    Actionable weekly habit goals
                  </div>
                </div>
              </div>
              <Link
                to="/wellness/plan"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-amber-600 to-orange-600 text-white text-sm font-bold shadow-button hover:shadow-glow-sm transform active:scale-98 transition-all"
              >
                <span>{hasPlan ? 'View Daily Plan' : 'Generate My Plan'}</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
              </Link>
            </div>

            {/* Feature 3: AI Health & Wellness Report */}
            <div className="group relative bg-white/90 backdrop-blur-md rounded-3xl border border-slate-200/90 hover:border-teal-300 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden p-7 hover:-translate-y-1">
              <div className="absolute -top-12 -right-12 w-36 h-36 bg-gradient-to-br from-indigo-100/60 to-purple-100/30 rounded-full blur-2xl group-hover:scale-125 transition-transform duration-500" />
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 text-white flex items-center justify-center text-2xl shadow-md shadow-indigo-500/20">
                    📋
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-indigo-50 text-indigo-700 border border-indigo-200">
                    PDF Export
                  </span>
                </div>
                <h2 className="text-xl font-bold text-slate-900 mb-2.5 font-sans group-hover:text-indigo-700 transition-colors">
                  AI Health & Wellness Report
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed mb-6">
                  Comprehensive 10-section report combining your health assessment, constitutional indicators, nutrition history, and AI recommendations with downloadable PDF.
                </p>
                <div className="space-y-2 mb-6">
                  <div className="flex items-center text-xs text-slate-600">
                    <svg className="w-4 h-4 mr-2 text-indigo-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                    Unified 10-section clinical-grade overview
                  </div>
                  <div className="flex items-center text-xs text-slate-600">
                    <svg className="w-4 h-4 mr-2 text-indigo-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                    Strengths, focus areas, and next steps
                  </div>
                  <div className="flex items-center text-xs text-slate-600">
                    <svg className="w-4 h-4 mr-2 text-indigo-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                    Download clean printable PDF report
                  </div>
                </div>
              </div>
              <Link
                to="/wellness/report"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-sm font-bold shadow-button hover:shadow-glow-sm transform active:scale-98 transition-all"
              >
                <span>View Full Report</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
              </Link>
            </div>
          </div>

          {/* Connected Flow Architecture Banner */}
          <div className="bg-white/85 backdrop-blur-md rounded-2xl border border-slate-200/80 p-6 md:p-8 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900 mb-2 font-sans flex items-center gap-2">
              <span className="text-teal-600">⚡</span>
              Integrated Personalization Architecture
            </h2>
            <p className="text-xs md:text-sm text-slate-600 mb-6">
              All three wellness features work in cohesion with your profile, tracking habits, and AyuBot:
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/60">
                <span className="text-xl block mb-1">👤</span>
                <p className="font-bold text-xs text-slate-800">1. User Profile</p>
                <p className="text-[11px] text-slate-500 mt-0.5">Demographics & Dosha</p>
              </div>
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/60">
                <span className="text-xl block mb-1">🤖</span>
                <p className="font-bold text-xs text-slate-800">2. AI Analysis</p>
                <p className="text-[11px] text-slate-500 mt-0.5">Food & Plan Engine</p>
              </div>
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/60">
                <span className="text-xl block mb-1">📈</span>
                <p className="font-bold text-xs text-slate-800">3. Progress Log</p>
                <p className="text-[11px] text-slate-500 mt-0.5">Water, Sleep, Meals</p>
              </div>
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/60">
                <span className="text-xl block mb-1">📊</span>
                <p className="font-bold text-xs text-slate-800">4. Visual Dashboard</p>
                <p className="text-[11px] text-slate-500 mt-0.5">Trends on Profile</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WellnessHubPage;
