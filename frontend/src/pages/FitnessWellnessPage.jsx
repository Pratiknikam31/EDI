// src/pages/FitnessWellnessPage.jsx
import React, { useState } from 'react';
import DNAHelixBackground from '../components/features/DNAHelixBackground';
import { Header } from '../components/layout/Header';
import navLinks from '../data/navLinks';
import { getHealthIssues } from '../data/healthData';
import { MedicalCard } from '../components/common/Card';
import { PrimaryButton } from '../components/common/Button';
import { useLanguage } from '../context/LanguageContext';

const HealthIssueCard = ({ issue, onSelect }) => {
  const { t } = useLanguage();
  return (
    <MedicalCard
      title={issue.name}
      icon={issue.icon}
      status="normal"
      onClick={() => onSelect(issue.id)}
    >
      <p className="text-gray-600 text-sm mb-4 line-clamp-3">
        {issue.description}
      </p>
      <div className="flex items-center text-primary-600 font-medium text-sm mt-auto">
        {t('fitnessWellness.viewDetails')}
        <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
        </svg>
      </div>
    </MedicalCard>
  );
};

const HealthIssueDetailModal = ({ issue, onClose }) => {
  const { t } = useLanguage();
  if (!issue) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-gray-900/60 backdrop-blur-sm overflow-y-auto">
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-3xl lg:max-w-4xl m-auto my-4 sm:my-8 animate-fade-in">
        {/* Header */}
        <div className="bg-gradient-to-r from-primary-500 to-health-500 p-4 sm:p-6 rounded-t-2xl">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3 sm:gap-4">
              <span className="text-3xl sm:text-4xl md:text-5xl">{issue.icon}</span>
              <div className="min-w-0">
                <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-white font-rajdhani truncate">{issue.name}</h2>
                <p className="text-white/80 text-xs sm:text-sm mt-1">{t('fitnessWellness.comprehensiveHealthGuide')}</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-white/80 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-white rounded-full p-2 flex-shrink-0"
              aria-label="Close details"
            >
              <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-3 sm:p-4 md:p-5 max-h-[calc(100vh-200px)] overflow-y-auto">
          <p className="text-gray-700 mb-3 sm:mb-4 text-sm sm:text-base leading-relaxed">{issue.description}</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {/* Symptoms */}
            <div className="bg-red-50 p-3 sm:p-4 rounded-lg border border-red-100">
              <div className="flex items-center mb-2">
                <div className="w-7 h-7 sm:w-8 sm:h-8 bg-red-100 rounded-lg flex items-center justify-center mr-2 flex-shrink-0">
                  <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
                  </svg>
                </div>
                <h3 className="text-sm sm:text-base font-semibold text-gray-800">{t('fitnessWellness.symptoms')}</h3>
              </div>
              <ul className="space-y-0.5">
                {issue.symptoms.map((s, i) => (
                  <li key={i} className="flex items-start text-xs sm:text-sm text-gray-600">
                    <span className="text-red-500 mr-1.5 mt-0.5 flex-shrink-0">•</span>
                    <span className="break-words">{s}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Home Remedies */}
            <div className="bg-green-50 p-3 sm:p-4 rounded-lg border border-green-100">
              <div className="flex items-center mb-2">
                <div className="w-7 h-7 sm:w-8 sm:h-8 bg-green-100 rounded-lg flex items-center justify-center mr-2 flex-shrink-0">
                  <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
                  </svg>
                </div>
                <h3 className="text-sm sm:text-base font-semibold text-gray-800">{t('fitnessWellness.homeRemedies')}</h3>
              </div>
              <ul className="space-y-0.5">
                {issue.remedies.map((r, i) => (
                  <li key={i} className="flex items-start text-xs sm:text-sm text-gray-600">
                    <span className="text-green-500 mr-1.5 mt-0.5 flex-shrink-0">•</span>
                    <span className="break-words">{r}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Suggested Medicines */}
            <div className="bg-blue-50 p-3 sm:p-4 rounded-lg border border-blue-100">
              <div className="flex items-center mb-2">
                <div className="w-7 h-7 sm:w-8 sm:h-8 bg-blue-100 rounded-lg flex items-center justify-center mr-2 flex-shrink-0">
                  <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path>
                  </svg>
                </div>
                <h3 className="text-sm sm:text-base font-semibold text-gray-800">{t('fitnessWellness.medicines')}</h3>
              </div>
              <ul className="space-y-0.5">
                {issue.medicines.map((m, i) => (
                  <li key={i} className="flex items-start text-xs sm:text-sm text-gray-600">
                    <span className="text-blue-500 mr-1.5 mt-0.5 flex-shrink-0">•</span>
                    <span className="break-words">{m}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Diet Plan */}
            <div className="bg-purple-50 p-3 sm:p-4 rounded-lg border border-purple-100 md:col-span-2">
              <div className="flex items-center mb-2">
                <div className="w-7 h-7 sm:w-8 sm:h-8 bg-purple-100 rounded-lg flex items-center justify-center mr-2 flex-shrink-0">
                  <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path>
                  </svg>
                </div>
                <h3 className="text-sm sm:text-base font-semibold text-gray-800">{t('fitnessWellness.dietPlan')}</h3>
              </div>
              <ul className="space-y-0.5">
                {issue.dietPlan.map((d, i) => (
                  <li key={i} className="flex items-start text-xs sm:text-sm text-gray-600">
                    <span className="text-purple-500 mr-1.5 mt-0.5 flex-shrink-0">•</span>
                    <span className="break-words" dangerouslySetInnerHTML={{ __html: d }}></span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Disclaimer */}
          <div className="mt-3 p-2.5 sm:p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
            <div className="flex items-start gap-2">
              <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-yellow-600 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd"></path>
              </svg>
              <p className="text-xs sm:text-sm text-yellow-800">
                <strong>Disclaimer:</strong> {t('fitnessWellness.disclaimer')}
              </p>
            </div>
          </div>

          {/* Action Button */}
          <div className="mt-3 flex justify-end">
            <PrimaryButton onClick={onClose} className="px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm">
              {t('common.close')}
            </PrimaryButton>
          </div>
        </div>
      </div>
    </div>
  );
};

const FitnessWellnessPage = () => {
  const { language, t } = useLanguage();
  const [selectedIssueId, setSelectedIssueId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const currentHealthIssues = getHealthIssues(language);
  const selectedIssue = selectedIssueId 
    ? currentHealthIssues.find(i => i.id === selectedIssueId) || null 
    : null;

  const filteredIssues = currentHealthIssues.filter(issue => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      issue.name.toLowerCase().includes(q) ||
      issue.description.toLowerCase().includes(q) ||
      issue.symptoms.some(s => s.toLowerCase().includes(q))
    );
  });

  const handleOpenDetails = (issueId) => {
    setSelectedIssueId(issueId);
  };

  const handleCloseDetails = () => {
    setSelectedIssueId(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-health-50">
      <Header logoSrc="/AyuCare_Logo.png" navItems={navLinks} logoHeight="h-12" />

      <div className="relative overflow-hidden">
        <DNAHelixBackground />

        <div className="relative z-10 container-medical py-6 sm:py-8 md:py-10">
          {/* Page Header */}
          <div className="text-center mb-6 sm:mb-8 md:mb-10">
            <div className="inline-flex items-center px-2.5 sm:px-3 py-1 sm:py-1.5 bg-primary-100 rounded-full text-primary-700 text-xs font-medium mb-3 sm:mb-4">
              <svg className="w-2.5 h-2.5 sm:w-3 sm:h-3 mr-1 sm:mr-1.5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z"></path>
              </svg>
              {t('fitnessWellness.healthInformationLibrary')}
            </div>

            <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 mb-2 sm:mb-3 font-rajdhani leading-tight">
              {t('fitnessWellness.healthInsightsRemedies')}
            </h1>

            <p className="text-xs sm:text-sm md:text-base text-gray-600 max-w-2xl mx-auto px-2">
              {t('fitnessWellness.exploreHealthIssues')}
            </p>
          </div>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-6 sm:mb-8 px-2">
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t('fitnessWellness.searchHealthIssues')}
                className="w-full px-3 sm:px-4 py-2 sm:py-2.5 rounded-lg border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-all shadow-sm text-xs sm:text-sm pr-10"
              />
              {searchQuery ? (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 p-1"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                  </svg>
                </button>
              ) : (
                <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                  </svg>
                </div>
              )}
            </div>
          </div>

          {/* Health Issues Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 px-2">
            {filteredIssues.map(issue => (
              <HealthIssueCard key={issue.id} issue={issue} onSelect={handleOpenDetails} />
            ))}
          </div>
        </div>
      </div>

      <HealthIssueDetailModal issue={selectedIssue} onClose={handleCloseDetails} />
    </div>
  );
};

export default FitnessWellnessPage;