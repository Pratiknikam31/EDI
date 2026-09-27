// src/components/common/RecipeDetailModal.jsx
import React from 'react';
import { useLanguage } from '../../context/LanguageContext';

export const RecipeDetailModal = ({ recipe, onClose }) => {
  const { t } = useLanguage();
  if (!recipe) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-gray-900/60 backdrop-blur-sm overflow-y-auto">
      <div className="relative bg-white p-4 sm:p-6 md:p-8 rounded-xl shadow-2xl max-w-2xl lg:max-w-3xl w-full m-auto my-4 sm:my-8 animate-fade-in">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 sm:top-4 right-3 sm:right-4 text-gray-600 hover:text-gray-800 transition-colors p-2 rounded-lg hover:bg-gray-100"
          aria-label="Close modal"
        >
          <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
          </svg>
        </button>

        <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6">
          <span className="text-3xl sm:text-4xl md:text-5xl">{recipe.icon}</span>
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-primary-600 font-rajdhani truncate">{recipe.title}</h2>
        </div>
        
        <p className="text-gray-600 text-base sm:text-lg mb-6 sm:mb-8">{recipe.summary}</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {/* Ingredients */}
          <div className="bg-primary-50 p-4 sm:p-6 rounded-xl border border-primary-100">
            <div className="flex items-center mb-3 sm:mb-4">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-primary-100 rounded-lg flex items-center justify-center mr-2 sm:mr-3">
                <svg className="w-4 h-4 sm:w-5 sm:h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path>
                </svg>
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-gray-800">{t('modals.recipe.ingredients')}</h3>
            </div>
            <ul className="space-y-1.5 sm:space-y-2">
              {recipe.ingredients.map((item, i) => (
                <li key={i} className="flex items-start text-sm sm:text-base text-gray-600">
                  <span className="text-primary-500 mr-2 mt-0.5 sm:mt-1 flex-shrink-0">•</span>
                  <span className="break-words">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Instructions */}
          <div className="bg-health-50 p-4 sm:p-6 rounded-xl border border-health-100">
            <div className="flex items-center mb-3 sm:mb-4">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-health-100 rounded-lg flex items-center justify-center mr-2 sm:mr-3">
                <svg className="w-4 h-4 sm:w-5 sm:h-5 text-health-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"></path>
                </svg>
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-gray-800">{t('modals.recipe.instructions')}</h3>
            </div>
            <ol className="space-y-1.5 sm:space-y-2">
              {recipe.instructions.map((step, i) => (
                <li key={i} className="flex items-start text-sm sm:text-base text-gray-600">
                  <span className="text-health-500 mr-2 mt-0.5 sm:mt-1 flex-shrink-0 font-semibold">{i + 1}.</span>
                  <span className="break-words">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="mt-6 sm:mt-8 p-3 sm:p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <p className="text-xs sm:text-sm text-yellow-800 text-center">
            {t('modals.recipe.disclaimer')}
          </p>
        </div>
      </div>
    </div>
  );
};
