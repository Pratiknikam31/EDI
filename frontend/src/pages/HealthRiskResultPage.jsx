// src/pages/HealthRiskResultPage.jsx
import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { Header } from '../components/layout/Header';
import navLinks from '../data/navLinks';
import DNAHelixBackground from '../components/features/DNAHelixBackground';
import { PrimaryButton, SecondaryButton, AyurvedaButton } from '../components/common/Button';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import api from '../utils/api';

/**
 * Circular Wellness Score Gauge
 */
const CircularScoreGauge = ({ score = 0, concernLevel = 'Moderate wellness concern' }) => {
  const radius = 68;
  const circumference = 2 * Math.PI * radius;
  const progressPercent = Math.min(100, Math.max(0, score));
  const dashOffset = circumference - (progressPercent / 100) * circumference;

  const getGaugeColors = () => {
    if (score < 30) {
      return {
        gradStart: '#10b981',
        gradEnd: '#059669',
        badge: 'bg-emerald-50 text-emerald-700 border-emerald-200',
        textColor: 'text-emerald-700',
      };
    }
    if (score < 60) {
      return {
        gradStart: '#f59e0b',
        gradEnd: '#d97706',
        badge: 'bg-amber-50 text-amber-700 border-amber-200',
        textColor: 'text-amber-700',
      };
    }
    return {
      gradStart: '#f43f5e',
      gradEnd: '#e11d48',
      badge: 'bg-rose-50 text-rose-700 border-rose-200',
      textColor: 'text-rose-700',
    };
  };

  const colors = getGaugeColors();

  return (
    <div className="relative flex flex-col items-center justify-center">
      <svg className="w-48 h-48 transform -rotate-90" viewBox="0 0 160 160">
        {/* Background Track */}
        <circle
          cx="80"
          cy="80"
          r={radius}
          fill="none"
          stroke="#f1f5f9"
          strokeWidth="12"
        />
        {/* Animated Progress Circle */}
        <circle
          cx="80"
          cy="80"
          r={radius}
          fill="none"
          stroke="url(#wellnessScoreGrad)"
          strokeWidth="12"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 1.2s cubic-bezier(0.4,0,0.2,1)' }}
        />
        <defs>
          <linearGradient id="wellnessScoreGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={colors.gradStart} />
            <stop offset="100%" stopColor={colors.gradEnd} />
          </linearGradient>
        </defs>
      </svg>

      {/* Center Score Text */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className={`text-4xl sm:text-5xl font-extrabold tracking-tight leading-none ${colors.textColor}`}>
          {score}
        </span>
        <span className="text-xs font-semibold text-slate-400 mt-1">/ 100</span>
        <span className={`text-[10px] font-bold mt-2 px-2.5 py-0.5 rounded-full border uppercase tracking-wider ${colors.badge}`}>
          {concernLevel}
        </span>
      </div>
    </div>
  );
};

const HealthRiskResultPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { t } = useLanguage();

  const [assessment, setAssessment] = useState(location.state?.assessmentResult || null);
  const [loading, setLoading] = useState(!location.state?.assessmentResult);
  const [fetchError, setFetchError] = useState('');

  useEffect(() => {
    if (!assessment) {
      // 1. Try reading from localStorage
      const cached = localStorage.getItem('ayu_latest_health_risk_assessment');
      if (cached) {
        try {
          const parsed = JSON.parse(cached);
          setAssessment(parsed);
          setLoading(false);
          return;
        } catch (e) {
          console.error('Error parsing cached assessment:', e);
        }
      }

      // 2. Fetch from backend API
      const fetchLatest = async () => {
        try {
          const res = await api.get('/health-risk-assessment/latest');
          if (res.data?.data) {
            setAssessment(res.data.data);
            localStorage.setItem('ayu_latest_health_risk_assessment', JSON.stringify(res.data.data));
          } else {
            setFetchError('No assessment found. Please complete an assessment first.');
          }
        } catch (err) {
          setFetchError('Could not load assessment result. Please take the assessment.');
        } finally {
          setLoading(false);
        }
      };

      fetchLatest();
    }
  }, [assessment]);

  const handlePrint = () => {
    window.print();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col">
        <Header logoSrc="/AyuCare_Logo.png" navItems={navLinks} logoHeight="h-10" />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="w-12 h-12 border-3 border-teal-200 border-t-teal-600 rounded-full animate-spin mx-auto mb-4" />
            <p className="text-sm font-medium text-slate-500">Loading your wellness assessment...</p>
          </div>
        </div>
      </div>
    );
  }

  if (fetchError || !assessment) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col">
        <Header logoSrc="/AyuCare_Logo.png" navItems={navLinks} logoHeight="h-10" />
        <div className="flex-1 flex items-center justify-center p-4">
          <div className="max-w-md w-full bg-white rounded-3xl p-8 border border-slate-200 text-center shadow-card">
            <div className="text-4xl mb-4">📋</div>
            <h2 className="text-xl font-bold text-slate-800 mb-2 font-rajdhani">
              No Assessment Found
            </h2>
            <p className="text-xs text-slate-500 mb-6 leading-relaxed">
              {fetchError || 'You have not completed an assessment yet. Take a quick 3-minute lifestyle assessment to see your wellness profile.'}
            </p>
            <AyurvedaButton
              onClick={() => navigate('/health-risk-assessment')}
              className="text-xs px-6 py-3 w-full"
            >
              Start New Assessment
            </AyurvedaButton>
          </div>
        </div>
      </div>
    );
  }

  const { overallScore, overallConcern, categories = {}, insights = {}, userMetrics = {}, isAIFallback, disclaimer } = assessment;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col selection:bg-teal-100 selection:text-teal-900 print:bg-white">
      <div className="print:hidden">
        <Header logoSrc="/AyuCare_Logo.png" navItems={navLinks} logoHeight="h-10" />
      </div>

      <div className="relative flex-1 overflow-hidden py-10 md:py-16">
        <div className="print:hidden">
          <DNAHelixBackground className="opacity-15" />
        </div>

        <div className="container-medical relative z-10 max-w-5xl mx-auto px-4">
          {/* Top Bar Actions */}
          <div className="flex items-center justify-between mb-8 print:hidden">
            <Link
              to="/health-risk-assessment"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-teal-700 bg-white px-4 py-2 rounded-full border border-slate-200 shadow-xs transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              <span>Retake Assessment</span>
            </Link>

            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-teal-700 bg-white px-4 py-2 rounded-full border border-slate-200 shadow-xs transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
              </svg>
              <span>Print / Save Report</span>
            </button>
          </div>

          {/* OVERALL SCORE HERO CARD */}
          <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/90 shadow-card mb-8">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
              {/* Left Details */}
              <div className="flex-1 text-center lg:text-left">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-bold uppercase tracking-wider mb-3">
                  <span className="w-2 h-2 rounded-full bg-teal-500 animate-pulse" />
                  Your Wellness Assessment Result
                </div>

                <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-rajdhani mb-2">
                  Overall Lifestyle Wellness Score
                </h1>

                <p className="text-xs sm:text-sm text-slate-600 max-w-xl leading-relaxed mb-6">
                  Calculated deterministically based on your reported sleep, physical activity, hydration, nutritional regularity, stress equilibrium, and daily habits.
                </p>

                {/* Quick Demographic Metrics */}
                <div className="inline-flex flex-wrap gap-2 text-xs font-semibold text-slate-600 bg-slate-50 p-2.5 rounded-2xl border border-slate-100">
                  {userMetrics.age && (
                    <span className="px-2.5 py-1 bg-white rounded-lg border border-slate-200/60 shadow-2xs">
                      Age: {userMetrics.age}
                    </span>
                  )}
                  {userMetrics.bmi && (
                    <span className="px-2.5 py-1 bg-white rounded-lg border border-slate-200/60 shadow-2xs">
                      BMI: {userMetrics.bmi} ({userMetrics.bmiCategory})
                    </span>
                  )}
                  {userMetrics.healthGoal && (
                    <span className="px-2.5 py-1 bg-white rounded-lg border border-slate-200/60 shadow-2xs">
                      Goal: {userMetrics.healthGoal}
                    </span>
                  )}
                </div>
              </div>

              {/* Right Gauge */}
              <div className="flex-shrink-0">
                <CircularScoreGauge score={overallScore} concernLevel={overallConcern} />
              </div>
            </div>
          </div>

          {/* CATEGORY BREAKDOWN SECTION */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-card mb-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-slate-900 font-rajdhani">
                  Category Breakdown
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Detailed scores across seven vital lifestyle dimensions (Lower Concern = Optimal Health)
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {Object.entries(categories).map(([key, cat]) => {
                const getCategoryBarColor = (score) => {
                  if (score < 30) return 'bg-emerald-500';
                  if (score < 60) return 'bg-amber-500';
                  return 'bg-rose-500';
                };

                return (
                  <div
                    key={key}
                    className="p-4 rounded-2xl bg-slate-50/70 border border-slate-200/60 flex flex-col justify-between hover:bg-white hover:border-teal-200 hover:shadow-xs transition-all duration-200"
                  >
                    <div>
                      {/* Card Header */}
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <span className="text-xl p-1.5 bg-white rounded-xl border border-slate-200/60 shadow-2xs">
                            {cat.icon}
                          </span>
                          <span className="text-xs font-bold text-slate-800">{cat.shortName}</span>
                        </div>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${cat.concern.badgeClass}`}>
                          {cat.concern.shortLabel}
                        </span>
                      </div>

                      <p className="text-[11px] text-slate-500 mb-3 line-clamp-1">
                        Selected: <span className="font-semibold text-slate-700">{cat.selectedOption}</span>
                      </p>
                    </div>

                    {/* Progress Bar & Score */}
                    <div>
                      <div className="flex items-center justify-between text-xs font-semibold mb-1">
                        <span className="text-[11px] text-slate-400">Concern Index</span>
                        <span className="text-slate-800">{cat.score} / 100</span>
                      </div>
                      <div className="w-full bg-slate-200/80 rounded-full h-2 overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${getCategoryBarColor(cat.score)}`}
                          style={{ width: `${Math.min(100, Math.max(8, cat.score))}%` }}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* AI WELLNESS INSIGHTS SECTION */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-card mb-8">
            {/* Header */}
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-teal-500 to-emerald-600 text-white flex items-center justify-center text-lg shadow-xs">
                ✨
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-lg sm:text-xl font-bold text-slate-900 font-rajdhani">
                    AI Wellness Insights
                  </h2>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-teal-50 text-teal-700 border border-teal-200">
                    {isAIFallback ? 'Baseline Engine' : 'Powered by Gemini AI'}
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-0.5">
                  Synthesized explanation of your wellness profile and daily habits
                </p>
              </div>
            </div>

            {/* Summary Box */}
            <div className="bg-teal-50/50 border border-teal-200/60 rounded-2xl p-5 mb-8 text-xs sm:text-sm text-slate-700 leading-relaxed">
              <p className="font-medium">{insights.summary}</p>
            </div>

            {/* Two-Column: Strengths & Areas to Improve */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              {/* Strengths */}
              <div className="p-5 rounded-2xl bg-emerald-50/40 border border-emerald-200/70">
                <div className="flex items-center gap-2 mb-4">
                  <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-xs font-bold">
                    ✓
                  </span>
                  <h3 className="text-sm font-bold text-emerald-900 uppercase tracking-wider">
                    Your Wellness Strengths
                  </h3>
                </div>
                <ul className="space-y-2.5">
                  {(insights.strengths || []).map((str, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-700 leading-relaxed">
                      <span className="text-emerald-600 mt-0.5">•</span>
                      <span>{str}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Areas to Improve */}
              <div className="p-5 rounded-2xl bg-amber-50/40 border border-amber-200/70">
                <div className="flex items-center gap-2 mb-4">
                  <span className="w-6 h-6 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center text-xs font-bold">
                    !
                  </span>
                  <h3 className="text-sm font-bold text-amber-900 uppercase tracking-wider">
                    Areas That May Need Attention
                  </h3>
                </div>
                <ul className="space-y-2.5">
                  {(insights.areasToImprove || []).map((area, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-700 leading-relaxed">
                      <span className="text-amber-600 mt-0.5">•</span>
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Personalized Recommendations */}
            <div className="border-t border-slate-100 pt-6">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800 mb-4 flex items-center gap-2">
                <span className="w-1.5 h-4 bg-teal-500 rounded-full" />
                Personalized Wellness Suggestions
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {(insights.recommendations || []).map((rec, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-slate-50 border border-slate-200/70 flex items-start gap-3"
                  >
                    <span className="w-6 h-6 rounded-full bg-teal-600 text-white flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <p className="text-xs text-slate-700 leading-relaxed font-medium">
                      {rec}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* AYURVEDIC WELLNESS CONTEXT */}
          <div className="bg-gradient-to-br from-emerald-50/80 via-teal-50/40 to-slate-50 rounded-3xl p-6 sm:p-8 border border-emerald-200/70 shadow-card mb-8">
            <div className="flex items-start gap-4">
              <span className="text-3xl p-2 bg-white rounded-2xl border border-emerald-200/80 shadow-xs flex-shrink-0">
                🌿
              </span>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-base sm:text-lg font-bold text-emerald-950 font-rajdhani">
                    Your Ayurvedic Wellness Context
                  </h3>
                  {user?.bodyType && (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
                      Dosha: {user.bodyType}
                    </span>
                  )}
                </div>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mb-4">
                  {insights.ayurvedicContext || 'Ayurveda emphasizes harmonious living through consistent daily routines (Dinacharya), digestion-nourishing foods (Ahara), and mental tranquility.'}
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  <Link to="/dosha-quiz">
                    <button className="text-xs font-bold text-emerald-800 hover:text-emerald-900 bg-white px-4 py-2 rounded-xl border border-emerald-300 shadow-2xs hover:bg-emerald-50 transition-colors">
                      {user?.bodyType ? 'Retake Dosha Quiz' : 'Discover Your Dosha Profile →'}
                    </button>
                  </Link>
                  <Link to="/ayurvedic-insights">
                    <button className="text-xs font-bold text-teal-800 hover:text-teal-900 bg-white px-4 py-2 rounded-xl border border-teal-300 shadow-2xs hover:bg-teal-50 transition-colors">
                      Explore Herbal Remedies →
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* PROFESSIONAL CARE NOTE & SAFETY DISCLAIMER */}
          <div className="space-y-4 mb-8">
            {/* Professional Care Note */}
            <div className={`p-5 rounded-2xl border text-xs leading-relaxed flex items-start gap-3 shadow-xs ${
              userMetrics.hasUrgentSymptoms
                ? 'bg-rose-50 border-rose-300 text-rose-900'
                : 'bg-blue-50/70 border-blue-200 text-blue-900'
            }`}>
              <span className="text-lg flex-shrink-0">
                {userMetrics.hasUrgentSymptoms ? '🚨' : '🩺'}
              </span>
              <div>
                <strong className="font-semibold block mb-0.5">
                  {userMetrics.hasUrgentSymptoms ? 'Urgent Healthcare Notice' : 'Professional Healthcare Note'}
                </strong>
                <p>{insights.professionalCareNote}</p>
              </div>
            </div>

            {/* Disclaimer */}
            <div className="p-5 rounded-2xl bg-slate-100/80 border border-slate-200 text-slate-600 text-xs leading-relaxed text-center">
              <strong className="block font-semibold text-slate-800 mb-1">Standard Medical Disclaimer</strong>
              {disclaimer || 'This assessment provides general wellness and educational information. It is not a medical diagnosis and does not replace advice from a qualified healthcare professional.'}
            </div>
          </div>

          {/* BOTTOM NAVIGATION ACTIONS */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 print:hidden">
            <Link to="/health-risk-assessment" className="w-full sm:w-auto">
              <AyurvedaButton className="w-full sm:w-auto text-xs px-8 py-4">
                Retake Assessment
              </AyurvedaButton>
            </Link>

            <Link to="/fitness-wellness" className="w-full sm:w-auto">
              <SecondaryButton className="w-full sm:w-auto text-xs px-6 py-4 border-slate-300 hover:border-teal-400">
                Explore Fitness & Wellness
              </SecondaryButton>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HealthRiskResultPage;
