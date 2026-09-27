import React from 'react';
import { useLanguage } from '../../context/LanguageContext';

export const ArticleDetailModal = ({ article, onClose }) => {
  const { t } = useLanguage();
  if (!article) return null;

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
          <span className="text-3xl sm:text-4xl md:text-5xl">{article.icon}</span>
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-primary-600 font-rajdhani truncate">{article.title}</h2>
        </div>
        
        <p className="text-gray-600 text-base sm:text-lg mb-3 sm:mb-4">{article.summary}</p>
        <p className="text-gray-500 text-xs sm:text-sm mb-6 sm:mb-8">{article.date}</p>

        <div className="bg-gray-50 p-4 sm:p-6 rounded-xl border border-gray-200 mb-6 sm:mb-8 max-h-96 overflow-y-auto">
          <p className="text-gray-700 text-sm sm:text-base whitespace-pre-line leading-relaxed">
            {article.content || 'No detailed content available for this article yet.'}
          </p>
        </div>

        {article.link && (
          <a
            href={article.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-4 sm:px-6 py-2 sm:py-3 rounded-lg bg-gradient-to-r from-primary-500 to-primary-600 text-white font-semibold shadow-button hover:shadow-lg transform hover:-translate-y-0.5 transition-all text-sm sm:text-base"
          >
            {t('modals.article.readFull')}
            <svg className="w-4 h-4 sm:w-5 sm:h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0l-7 7"></path>
            </svg>
          </a>
        )}

        <div className="mt-6 sm:mt-8 p-3 sm:p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <p className="text-xs sm:text-sm text-yellow-800 text-center">
            {t('modals.article.disclaimer')}
          </p>
        </div>
      </div>
    </div>
  );
};
