// src/pages/KnowledgeHubPage.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DNAHelixBackground from '../components/features/DNAHelixBackground';
import { Header } from '../components/layout/Header';
import navLinks from '../data/navLinks';
import { getHealthcareNews, getIndianHealthRecipes } from '../data/knowledgeHubData';
import { RecipeDetailModal } from '../components/common/RecipeDetailModal';
import { ArticleDetailModal } from '../components/common/ArticleDetailModal';
import { Card } from '../components/common/Card';
import { useLanguage } from '../context/LanguageContext';

const KnowledgeCard = ({ item, onSelect }) => {
  const { t } = useLanguage();
  const isRecipe = item.ingredients !== undefined;

  return (
    <Card
      title={item.title}
      icon={item.icon}
      onClick={() => onSelect(item)}
      className="cursor-pointer"
    >
      <div className="mb-4">
        <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-wider rounded-full bg-primary-100 text-primary-700">
          {item.category}
        </span>
      </div>
      <p className="text-gray-600 text-sm mb-4 line-clamp-3">{item.summary}</p>
      <div className="flex items-center text-primary-600 font-medium text-sm mt-auto">
        {isRecipe ? t('knowledgeHub.viewRecipe') : t('knowledgeHub.readArticle')}
        <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
        </svg>
      </div>
    </Card>
  );
};

const KnowledgeHubPage = () => {
  const { language, t } = useLanguage();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('news');
  const [selectedRecipeId, setSelectedRecipeId] = useState(null);
  const [selectedArticleId, setSelectedArticleId] = useState(null);

  const currentNews = getHealthcareNews(language);
  const currentRecipes = getIndianHealthRecipes(language);

  const selectedRecipe = selectedRecipeId 
    ? currentRecipes.find(r => r.id === selectedRecipeId) || null 
    : null;
    
  const selectedArticle = selectedArticleId 
    ? currentNews.find(a => a.id === selectedArticleId) || null 
    : null;

  const handleCardSelect = (item) => {
    if (item.ingredients) {
      setSelectedRecipeId(item.id);
      setSelectedArticleId(null);
    } else {
      setSelectedArticleId(item.id);
      setSelectedRecipeId(null);
    }
  };

  const handleCloseModals = () => {
    setSelectedRecipeId(null);
    setSelectedArticleId(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-health-50">
      <Header logoSrc="/AyuCare_Logo.png" navItems={navLinks} logoHeight="h-12" />
      
      <div className="relative overflow-hidden">
        <DNAHelixBackground />
        
        <div className="relative z-10 container-medical py-16">
          {/* Page Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center px-4 py-2 bg-health-100 rounded-full text-health-700 text-sm font-medium mb-6">
              <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 015.5 14c1.669 0 3.218.51 4.5 1.385A7.962 7.962 0 0114.5 14c1.255 0 2.443.29 3.5.804v-10A7.968 7.968 0 0014.5 4c-1.255 0-2.443.29-3.5.804V12a1 1 0 11-2 0V4.804z"></path>
              </svg>
              {t('knowledgeHub.healthLibrary')}
            </div>

            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6 font-rajdhani">
              {t('knowledgeHub.knowledgeHub')}
            </h1>

            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t('knowledgeHub.knowledgeHubDescription')}
            </p>
          </div>

          {/* Tab Navigation */}
          <div className="flex justify-center mb-10">
            <div className="inline-flex bg-white rounded-lg shadow-md p-1">
              <button
                onClick={() => setActiveTab('news')}
                className={`px-6 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                  activeTab === 'news'
                    ? 'bg-primary-500 text-white shadow-md'
                    : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'
                }`}
              >
                <span className="flex items-center">
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"></path>
                  </svg>
                  {t('knowledgeHub.healthcareNews')}
                </span>
              </button>
              <button
                onClick={() => setActiveTab('recipes')}
                className={`px-6 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                  activeTab === 'recipes'
                    ? 'bg-health-500 text-white shadow-md'
                    : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'
                }`}
              >
                <span className="flex items-center">
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
                  </svg>
                  {t('knowledgeHub.indianHealthRecipes')}
                </span>
              </button>
              <button
                onClick={() => navigate('/fitness-wellness')}
                className={`px-6 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                  activeTab === 'fitness'
                    ? 'bg-teal-500 text-white shadow-md'
                    : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'
                }`}
              >
                <span className="flex items-center">
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
                  </svg>
                  {t('navbar.fitnessWellness')}
                </span>
              </button>
            </div>
          </div>

          {/* Content Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {activeTab === 'news' && currentNews.map(item => (
              <KnowledgeCard key={item.id} item={item} onSelect={handleCardSelect} />
            ))}
            {activeTab === 'recipes' && currentRecipes.map(item => (
              <KnowledgeCard key={item.id} item={item} onSelect={handleCardSelect} />
            ))}
          </div>

          {/* Empty State */}
          {((activeTab === 'news' && currentNews.length === 0) ||
            (activeTab === 'recipes' && currentRecipes.length === 0)) && (
            <div className="text-center py-12">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mb-4">
                <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
              </div>
              <h3 className="text-lg font-medium text-gray-600 mb-2">{t('knowledgeHub.noContentAvailable')}</h3>
              <p className="text-gray-500">{t('knowledgeHub.checkBackLater')}</p>
            </div>
          )}
        </div>
      </div>

      <RecipeDetailModal recipe={selectedRecipe} onClose={handleCloseModals} />
      <ArticleDetailModal article={selectedArticle} onClose={handleCloseModals} />
    </div>
  );
};

export default KnowledgeHubPage;
