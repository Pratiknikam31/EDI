import React, { useState, useEffect } from 'react';
import HeroVideoBackground from '../components/features/HeroVideoBackground';
import DNAHelixBackground from '../components/features/DNAHelixBackground';
import { Header } from '../components/layout/Header';
import { PrimaryButton, SecondaryButton } from '../components/common/Button';
import navLinks from '../data/navLinks';
import { Link } from 'react-router-dom';
import { jsonServerUrl } from '../utils/jsonServer';
import ChatbotWidget from '../components/features/ChatbotWidget';
import { useLanguage } from '../context/LanguageContext';

const HomePage = () => {
  const { t } = useLanguage();
  const [homeCardsData, setHomeCardsData] = useState([]);
  const [loadingCards, setLoadingCards] = useState(true);
  const [errorCards, setErrorCards] = useState(null);

  useEffect(() => {
    const fetchHomeCards = async () => {
      try {
        const response = await fetch(jsonServerUrl('homePageCards'));
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const result = await response.json();
        setHomeCardsData(result);
      } catch (e) {
        console.error("Failed to fetch homepage cards:", e);
        setErrorCards(e);
      } finally {
        setLoadingCards(false);
      }
    };

    fetchHomeCards();
  }, []);

  const getCardTheme = (id) => {
    switch (id) {
      case 'compass':
        return {
          badge: 'bg-cyan-50 text-cyan-700 border-cyan-200/80',
          iconBg: 'bg-cyan-50/80 border-cyan-200 text-cyan-600',
          hoverBorder: 'hover:border-cyan-300',
          hoverShadow: 'hover:shadow-[0_12px_30px_rgba(6,182,212,0.12)]',
          accentColor: 'text-cyan-700',
          bulletColor: 'text-cyan-500',
          tag: 'AI Diagnostic',
        };
      case 'ayurvedic':
        return {
          badge: 'bg-emerald-50 text-emerald-700 border-emerald-200/80',
          iconBg: 'bg-emerald-50/80 border-emerald-200 text-emerald-600',
          hoverBorder: 'hover:border-emerald-300',
          hoverShadow: 'hover:shadow-[0_12px_30px_rgba(16,185,129,0.12)]',
          accentColor: 'text-emerald-700',
          bulletColor: 'text-emerald-500',
          tag: 'Ancient Wisdom',
        };
      case 'fitness':
        return {
          badge: 'bg-teal-50 text-teal-700 border-teal-200/80',
          iconBg: 'bg-teal-50/80 border-teal-200 text-teal-600',
          hoverBorder: 'hover:border-teal-300',
          hoverShadow: 'hover:shadow-[0_12px_30px_rgba(13,148,136,0.12)]',
          accentColor: 'text-teal-700',
          bulletColor: 'text-teal-500',
          tag: 'Vitality & Health',
        };
      case 'knowledge':
        return {
          badge: 'bg-indigo-50 text-indigo-700 border-indigo-200/80',
          iconBg: 'bg-indigo-50/80 border-indigo-200 text-indigo-600',
          hoverBorder: 'hover:border-indigo-300',
          hoverShadow: 'hover:shadow-[0_12px_30px_rgba(99,102,241,0.12)]',
          accentColor: 'text-indigo-700',
          bulletColor: 'text-indigo-500',
          tag: 'Research & Guides',
        };
      case 'healthRisk':
        return {
          badge: 'bg-violet-50 text-violet-700 border-violet-200/80',
          iconBg: 'bg-violet-50/80 border-violet-200 text-violet-600',
          hoverBorder: 'hover:border-violet-300',
          hoverShadow: 'hover:shadow-[0_12px_30px_rgba(139,92,246,0.12)]',
          accentColor: 'text-violet-700',
          bulletColor: 'text-violet-500',
          tag: 'AI Wellness Screening',
        };
      default:
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col selection:bg-teal-100 selection:text-teal-900">
      <Header logoSrc="/AyuCare_Logo.png" navItems={navLinks} logoHeight="h-10" />

      {/* Hero Section with Cinematic Video & Ambient 3D DNA */}
      <HeroVideoBackground videoSrc="/videos/hero-wellness.mp4" posterSrc="/videos/hero-poster.jpg">
        <DNAHelixBackground className="opacity-25" />

        <div className="container-medical relative z-10 pt-16 pb-20 md:pt-24 md:pb-28">
          <div className="text-center max-w-4xl mx-auto px-4">
            {/* Small Trust Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-teal-200 text-xs font-semibold mb-8 shadow-xs animate-in fade-in duration-500">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>{t('home.trustedBy')}</span>
            </div>

            {/* Main Cinematic Heading */}
            <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white mb-6 tracking-tight leading-[1.15]">
              {t('home.healthcareRight')}{' '}
              <span className="bg-gradient-to-r from-cyan-300 via-teal-200 to-cyan-300 bg-clip-text text-transparent drop-shadow-sm">
                {t('home.right')}
              </span>
              , {t('home.notPrivilege')}{' '}
              <span className="bg-gradient-to-r from-emerald-300 via-teal-200 to-emerald-300 bg-clip-text text-transparent drop-shadow-sm">
                {t('home.privilege')}
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg md:text-xl text-slate-200/95 font-normal mb-10 max-w-2xl mx-auto leading-relaxed">
              {t('home.subtitle')}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <Link to="/ai-health-compass" className="w-full sm:w-auto">
                <PrimaryButton className="w-full sm:w-auto px-8 py-4 text-base font-bold shadow-glow-sm hover:shadow-glow rounded-xl">
                  <span>{t('home.startSymptomCheck')}</span>
                  <svg className="w-5 h-5 ml-1 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </PrimaryButton>
              </Link>
              <Link to="/ayurvedic-insights" className="w-full sm:w-auto">
                <button className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold rounded-xl bg-white/10 hover:bg-white/20 text-white backdrop-blur-md border border-white/25 shadow-sm transform hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200">
                  <span>{t('home.exploreFeatures')}</span>
                  <svg className="w-4 h-4 text-teal-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
              </Link>
            </div>

            {/* Subtle Visual Wellness Badges */}
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900/60 backdrop-blur-md border border-white/10 text-slate-300 text-xs font-medium">
                <span className="text-teal-400">✨</span> {t('home.aiDiagnosticEngine')}
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900/60 backdrop-blur-md border border-white/10 text-slate-300 text-xs font-medium">
                <span className="text-emerald-400">🌿</span> {t('home.ayurvedicPrinciples')}
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900/60 backdrop-blur-md border border-white/10 text-slate-300 text-xs font-medium">
                <span className="text-cyan-400">🛡️</span> {t('home.privateHipaa')}
              </div>
            </div>
          </div>

          {/* Glassmorphic Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6 mt-16 max-w-3xl mx-auto px-4">
            <div className="p-5 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-glass text-center transform hover:-translate-y-1 transition-all duration-300 group">
              <div className="w-10 h-10 mx-auto mb-2 rounded-xl bg-teal-500/20 flex items-center justify-center text-teal-300 group-hover:scale-110 transition-transform">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <div className="text-3xl font-extrabold text-white tracking-tight">10K+</div>
              <div className="text-xs font-semibold text-teal-200/90 uppercase tracking-wider mt-1">{t('home.activeUsers')}</div>
            </div>

            <div className="p-5 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-glass text-center transform hover:-translate-y-1 transition-all duration-300 group">
              <div className="w-10 h-10 mx-auto mb-2 rounded-xl bg-emerald-500/20 flex items-center justify-center text-emerald-300 group-hover:scale-110 transition-transform">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="text-3xl font-extrabold text-white tracking-tight">95%</div>
              <div className="text-xs font-semibold text-emerald-200/90 uppercase tracking-wider mt-1">{t('home.satisfaction')}</div>
            </div>

            <div className="p-5 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-glass text-center transform hover:-translate-y-1 transition-all duration-300 group">
              <div className="w-10 h-10 mx-auto mb-2 rounded-xl bg-cyan-500/20 flex items-center justify-center text-cyan-300 group-hover:scale-110 transition-transform">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="text-3xl font-extrabold text-white tracking-tight">24/7</div>
              <div className="text-xs font-semibold text-cyan-200/90 uppercase tracking-wider mt-1">{t('home.support')}</div>
            </div>
          </div>
        </div>
      </HeroVideoBackground>

      {/* Features Section ("Comprehensive Health Solutions") */}
      <section className="py-20 bg-slate-50/60 border-b border-slate-200/60">
        <div className="container-medical">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-teal-100/70 text-teal-800 text-xs font-bold uppercase tracking-wider mb-3">
              {t('home.comprehensiveHealthSolutions')}
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
              {t('home.everythingYouNeed')}
            </h2>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              {t('home.poweredInsights')}
            </p>
          </div>

          {/* Dynamic Cards Grid */}
          {loadingCards ? (
            <div className="flex flex-col justify-center items-center py-16">
              <div className="animate-spin rounded-full h-12 w-12 border-3 border-teal-200 border-t-teal-600"></div>
              <p className="text-sm font-medium text-slate-500 mt-4">{t('home.loadingHealthModules')}</p>
            </div>
          ) : errorCards ? (
            <div className="max-w-xl mx-auto bg-rose-50 border border-rose-200 text-rose-700 px-6 py-4 rounded-2xl text-center shadow-xs">
              <p className="font-semibold text-sm">{t('home.unableToLoadFeatures')}</p>
              <p className="text-xs text-rose-500 mt-1">{errorCards.message}</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
              {homeCardsData.map((card) => {
                const theme = getCardTheme(card.id);
                return (
                  <Link
                    to={card.route}
                    key={card.id}
                    className={`group flex flex-col justify-between h-full bg-white rounded-2xl p-6 border border-slate-200/90 shadow-card hover:shadow-card-hover ${theme.hoverBorder} ${theme.hoverShadow} transform hover:-translate-y-1 transition-all duration-300 relative overflow-hidden`}
                  >
                    {/* Top Tag & Icon */}
                    <div>
                      <div className="flex items-center justify-between mb-5">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center border text-2xl shadow-xs transition-transform duration-300 group-hover:scale-105 ${theme.iconBg}`}>
                          <span>{card.icon}</span>
                        </div>
                        <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider border ${theme.badge}`}>
                          {t(`home.cards.${card.id}.tag`)}
                        </span>
                      </div>

                      {/* Title */}
                      <h3 className="text-xl font-bold text-slate-900 group-hover:text-teal-700 transition-colors mb-2">
                        {t(`home.cards.${card.id}.title`)}
                      </h3>

                      {/* Description */}
                      <p className="text-slate-600 text-sm leading-relaxed mb-6">
                        {t(`home.cards.${card.id}.summary`)}
                      </p>

                      {/* Feature checklist */}
                      <ul className="space-y-2.5 mb-6 border-t border-slate-100 pt-4">
                        {(t(`home.cards.${card.id}.features`, { returnObjects: true }) || card.features).map((feature, index) => (
                          <li key={index} className="flex items-center text-xs font-medium text-slate-700">
                            <svg className={`w-4 h-4 mr-2 flex-shrink-0 ${theme.bulletColor}`} fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Bottom CTA Arrow */}
                    <div className="pt-2 flex items-center justify-between text-xs font-bold text-slate-700 group-hover:text-teal-700 transition-colors">
                      <span>{t('home.exploreModule')}</span>
                      <span className="w-7 h-7 rounded-full bg-slate-100 group-hover:bg-teal-50 flex items-center justify-center group-hover:translate-x-1 transition-all">
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
                        </svg>
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Premium Wellness Philosophy Section ("Modern Technology. Ancient Wisdom.") */}
      <section className="py-20 bg-white relative overflow-hidden">
        {/* Subtle decorative background glow */}
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-teal-100/40 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-100/40 rounded-full blur-3xl pointer-events-none" />

        <div className="container-medical relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Narrative Column */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold uppercase tracking-wider border border-emerald-200/80 mb-4">
                <span>🌿</span> {t('home.modernTechnologyAncientWisdom')}
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight mb-6">
                {t('home.bridgingTitle')}
              </h2>
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-8">
                {t('home.bridgingDescription')}
              </p>

              {/* 3 Core Pillars */}
              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3.5 p-4 rounded-xl bg-slate-50/80 border border-slate-100 hover:bg-slate-50 transition-colors">
                  <div className="w-9 h-9 rounded-lg bg-teal-100 flex items-center justify-center text-teal-700 flex-shrink-0 font-bold text-sm">
                    01
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-slate-900 mb-1">{t('home.pillar1Title')}</h4>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {t('home.pillar1Description')}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-4 rounded-xl bg-slate-50/80 border border-slate-100 hover:bg-slate-50 transition-colors">
                  <div className="w-9 h-9 rounded-lg bg-emerald-100 flex items-center justify-center text-emerald-700 flex-shrink-0 font-bold text-sm">
                    02
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-slate-900 mb-1">{t('home.pillar2Title')}</h4>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {t('home.pillar2Description')}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-4 rounded-xl bg-slate-50/80 border border-slate-100 hover:bg-slate-50 transition-colors">
                  <div className="w-9 h-9 rounded-lg bg-cyan-100 flex items-center justify-center text-cyan-700 flex-shrink-0 font-bold text-sm">
                    03
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-slate-900 mb-1">{t('home.pillar3Title')}</h4>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {t('home.pillar3Description')}
                    </p>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <Link to="/dosha-quiz">
                <button className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-slate-900 hover:bg-teal-900 text-white font-bold text-sm shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200">
                  <span>{t('home.takeDoshaQuiz')}</span>
                  <svg className="w-4 h-4 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </button>
              </Link>
            </div>

            {/* Right Interactive Dashboard Card Preview */}
            <div className="lg:col-span-5">
              <div className="relative p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-slate-900 via-teal-950 to-slate-900 border border-teal-800/40 shadow-2xl text-white overflow-hidden">
                {/* Subtle light streak */}
                <div className="absolute -top-24 -right-24 w-48 h-48 bg-teal-500/20 rounded-full blur-2xl pointer-events-none" />

                <div className="flex items-center justify-between mb-6">
                  <div>
                    <span className="text-xs font-semibold text-teal-300 uppercase tracking-wider">{t('home.previewCard.liveInsight')}</span>
                    <h3 className="text-xl font-extrabold text-white mt-0.5">{t('home.previewCard.matrixTitle')}</h3>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold">
                    {t('home.previewCard.optimalVitality')}
                  </span>
                </div>

                {/* Score Dial */}
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 mb-6 flex items-center justify-between">
                  <div>
                    <p className="text-xs text-slate-300">{t('home.previewCard.wellnessScore')}</p>
                    <div className="text-3xl font-extrabold text-white mt-0.5">
                      94<span className="text-lg font-normal text-teal-300">/100</span>
                    </div>
                  </div>
                  <div className="w-12 h-12 rounded-full border-2 border-teal-400/80 border-t-emerald-400 flex items-center justify-center font-bold text-xs text-teal-200">
                    +6%
                  </div>
                </div>

                {/* Dosha Distribution Progress Bars */}
                <div className="space-y-3.5 mb-6">
                  <div>
                    <div className="flex justify-between text-xs font-medium mb-1">
                      <span className="text-cyan-300">{t('home.previewCard.vata')}</span>
                      <span className="text-slate-300">32%</span>
                    </div>
                    <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-cyan-500 to-teal-400 rounded-full" style={{ width: '32%' }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-medium mb-1">
                      <span className="text-amber-300">{t('home.previewCard.pittaDominant')}</span>
                      <span className="text-slate-300">46%</span>
                    </div>
                    <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-amber-400 to-rose-400 rounded-full" style={{ width: '46%' }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-medium mb-1">
                      <span className="text-emerald-300">{t('home.previewCard.kapha')}</span>
                      <span className="text-slate-300">22%</span>
                    </div>
                    <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-emerald-400 to-teal-500 rounded-full" style={{ width: '22%' }} />
                    </div>
                  </div>
                </div>

                {/* AI Daily Recommendation Snippet */}
                <div className="p-3.5 rounded-xl bg-teal-900/40 border border-teal-700/40 flex items-center gap-3 text-xs text-teal-100">
                  <span className="text-base">🍵</span>
                  <p>
                    <strong className="text-white">{t('home.previewCard.dailyGuideline')}</strong> {t('home.previewCard.dailyGuidelineText')}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section ("Start Your Wellness Journey Today") */}
      <section className="relative overflow-hidden bg-gradient-to-r from-teal-900 via-teal-800 to-emerald-900 text-white py-20">
        {/* Background ambient lighting */}
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            background: 'radial-gradient(circle at 70% 50%, rgba(16, 185, 129, 0.4) 0%, transparent 60%)'
          }}
        />

        <div className="container-medical text-center relative z-10 max-w-3xl mx-auto px-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-teal-200 text-xs font-semibold uppercase tracking-wider mb-4 border border-white/15">
            {t('home.cta.badge')}
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-5 tracking-tight">
            {t('home.cta.title')}
          </h2>

          <p className="text-teal-100/90 text-base sm:text-lg mb-8 max-w-2xl mx-auto leading-relaxed">
            {t('home.cta.subtitle')}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link to="/ai-health-compass" className="w-full sm:w-auto">
              <button className="w-full sm:w-auto px-9 py-4 rounded-xl bg-white text-teal-900 hover:bg-teal-50 font-bold text-base shadow-xl transform hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 flex items-center justify-center gap-2">
                <span>{t('home.cta.getStarted')}</span>
                <svg className="w-4 h-4 text-teal-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
            </Link>
            <Link to="/dosha-quiz" className="w-full sm:w-auto">
              <button className="w-full sm:w-auto px-8 py-4 rounded-xl bg-teal-800/60 hover:bg-teal-800 text-white font-semibold text-base border border-white/20 backdrop-blur-sm transform hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200">
                <span>{t('home.cta.checkDosha')}</span>
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* 3D Chatbot Widget */}
      <ChatbotWidget />
    </div>
  );
};

export default HomePage;