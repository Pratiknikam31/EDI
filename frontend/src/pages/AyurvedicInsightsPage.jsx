import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Header } from '../components/layout/Header';
import navLinks from '../data/navLinks';
import DNAHelixBackground from '../components/features/DNAHelixBackground';
import { PrimaryButton, SecondaryButton } from '../components/common/Button';
import { AyurvedaCard } from '../components/common/Card';
import { InformationModal } from '../components/common/InformationModal';
import { YogaAsanasModal } from '../components/common/YogaAsanasModal';
import { getHerbalRemedies, getMindBodyPractices, getYogaAsanas } from '../data/ayurvedicInsightsData';
import { useLanguage } from '../context/LanguageContext';

const AyurvedicInsightsPage = () => {
  const { language, t } = useLanguage();
  const [isHerbsModalOpen, setIsHerbsModalOpen] = useState(false);
  const [isMindBodyModalOpen, setIsMindBodyModalOpen] = useState(false);
  const [isYogaModalOpen, setIsYogaModalOpen] = useState(false);

  const herbalRemedies = getHerbalRemedies(language);
  const mindBodyPractices = getMindBodyPractices(language);
  const yogaAsanas = getYogaAsanas(language);

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-health-50">
      <Header logoSrc="/AyuCare_Logo.png" navItems={navLinks} logoHeight="h-12" />
      
      <div className="relative overflow-hidden">
        <DNAHelixBackground />
        
        <div className="relative z-10 container-medical py-16">
          {/* Page Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-4 py-2 bg-health-100 rounded-full text-health-700 text-sm font-medium mb-6">
              <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z"></path>
              </svg>
              {t('ayurvedicInsights.ancientWisdomModernApplication')}
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6 font-rajdhani">
              {t('ayurvedicInsights.ayurvedicInsights')}
            </h1>
            
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t('ayurvedicInsights.ayurvedicDescription')}
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            <AyurvedaCard 
              title={t('ayurvedicInsights.discoverYourDosha')} 
              icon="🤔"
              doshaType="vata"
            >
              <p className="text-gray-600 mb-6">{t('ayurvedicInsights.discoverDoshaDescription')}</p>
              <div className="flex flex-col space-y-3">
                <div className="flex items-center text-sm text-gray-500">
                  <svg className="w-4 h-4 text-health-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
                  </svg>
                  {t('ayurvedicInsights.personalizedBodyTypeAnalysis')}
                </div>
                <div className="flex items-center text-sm text-gray-500">
                  <svg className="w-4 h-4 text-health-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
                  </svg>
                  {t('ayurvedicInsights.customizedRecommendations')}
                </div>
                <div className="flex items-center text-sm text-gray-500">
                  <svg className="w-4 h-4 text-health-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
                  </svg>
                  {t('ayurvedicInsights.holisticWellnessGuidance')}
                </div>
              </div>
              <div className="mt-6">
                <Link to="/dosha-quiz">
                  <PrimaryButton className="w-full">
                    {t('ayurvedicInsights.takeDoshaQuiz')}
                  </PrimaryButton>
                </Link>
              </div>
            </AyurvedaCard>

            <AyurvedaCard 
              title={t('ayurvedicInsights.herbalRemedies')} 
              icon="🌱"
              doshaType="pitta"
            >
              <p className="text-gray-600 mb-6">{t('ayurvedicInsights.herbalRemediesDescription')}</p>
              <div className="flex flex-col space-y-3">
                <div className="flex items-center text-sm text-gray-500">
                  <svg className="w-4 h-4 text-health-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
                  </svg>
                  {t('ayurvedicInsights.extensiveHerbDatabase')}
                </div>
                <div className="flex items-center text-sm text-gray-500">
                  <svg className="w-4 h-4 text-health-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
                  </svg>
                  {t('ayurvedicInsights.traditionalUsageGuides')}
                </div>
                <div className="flex items-center text-sm text-gray-500">
                  <svg className="w-4 h-4 text-health-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
                  </svg>
                  {t('ayurvedicInsights.safetyPrecautions')}
                </div>
              </div>
              <div className="mt-6">
                <SecondaryButton 
                  className="w-full"
                  onClick={() => setIsHerbsModalOpen(true)}
                >
                  {t('ayurvedicInsights.exploreHerbs')}
                </SecondaryButton>
              </div>
            </AyurvedaCard>

            <AyurvedaCard 
              title={t('ayurvedicInsights.mindBodyBalance')} 
              icon="🧘‍♀️"
              doshaType="kapha"
            >
              <p className="text-gray-600 mb-6">{t('ayurvedicInsights.mindBodyDescription')}</p>
              <div className="flex flex-col space-y-3">
                <div className="flex items-center text-sm text-gray-500">
                  <svg className="w-4 h-4 text-health-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
                  </svg>
                  {t('ayurvedicInsights.yogaMeditationGuides')}
                </div>
                <div className="flex items-center text-sm text-gray-500">
                  <svg className="w-4 h-4 text-health-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
                  </svg>
                  {t('ayurvedicInsights.dailyRoutineSuggestions')}
                </div>
                <div className="flex items-center text-sm text-gray-500">
                  <svg className="w-4 h-4 text-health-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
                  </svg>
                  {t('ayurvedicInsights.stressManagementTips')}
                </div>
              </div>
              <div className="mt-6">
                <SecondaryButton 
                  className="w-full"
                  onClick={() => setIsMindBodyModalOpen(true)}
                >
                  {t('ayurvedicInsights.learnPractices')}
                </SecondaryButton>
              </div>
            </AyurvedaCard>

            <AyurvedaCard 
              title={t('ayurvedicInsights.healingYogaAsanas')} 
              icon="🧘‍♂️"
              doshaType="yoga"
            >
              <p className="text-gray-600 mb-6">{t('ayurvedicInsights.yogaAsanasDescription')}</p>
              <div className="flex flex-col space-y-3">
                <div className="flex items-center text-sm text-gray-500">
                  <svg className="w-4 h-4 text-health-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
                  </svg>
                  {t('ayurvedicInsights.stepByStepPostureGuide')}
                </div>
                <div className="flex items-center text-sm text-gray-500">
                  <svg className="w-4 h-4 text-health-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
                  </svg>
                  {t('ayurvedicInsights.clearPoseSymbolsArtwork')}
                </div>
                <div className="flex items-center text-sm text-gray-500">
                  <svg className="w-4 h-4 text-health-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
                  </svg>
                  {t('ayurvedicInsights.doshaTargetedHealthBenefits')}
                </div>
              </div>
              <div className="mt-6">
                <SecondaryButton 
                  className="w-full !bg-emerald-600 hover:!bg-emerald-700 !text-white !border-emerald-600"
                  onClick={() => setIsYogaModalOpen(true)}
                >
                  {t('ayurvedicInsights.exploreYogaAsanas')}
                </SecondaryButton>
              </div>
            </AyurvedaCard>
          </div>

          {/* Additional Information */}
          <div className="mt-16 bg-white rounded-2xl shadow-lg p-8 max-w-4xl mx-auto">
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">{t('ayurvedicInsights.understandingAyurveda')}</h3>
                <p className="text-gray-600">
                  {t('ayurvedicInsights.ayurvedaDescription')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <InformationModal
        isOpen={isHerbsModalOpen}
        onClose={() => setIsHerbsModalOpen(false)}
        title={t('modals.info.herbsTitle')}
        icon="🌱"
        items={herbalRemedies}
      />
      
      <InformationModal
        isOpen={isMindBodyModalOpen}
        onClose={() => setIsMindBodyModalOpen(false)}
        title={t('modals.info.mindBodyTitle')}
        icon="🧘‍♀️"
        items={mindBodyPractices}
      />

      <YogaAsanasModal
        isOpen={isYogaModalOpen}
        onClose={() => setIsYogaModalOpen(false)}
        asanas={yogaAsanas}
      />
    </div>
  );
};

export default AyurvedicInsightsPage;