import React from 'react';
import { useLanguage } from '../../context/LanguageContext';

export const InformationModal = ({ isOpen, onClose, title, icon, items }) => {
  const { t } = useLanguage();
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-gray-900/60 backdrop-blur-sm overflow-y-auto">
      <div className="relative bg-white p-4 sm:p-6 md:p-8 rounded-xl shadow-2xl max-w-2xl lg:max-w-4xl w-full m-auto my-4 sm:my-8 animate-fade-in">
        <button
          onClick={onClose}
          className="absolute top-3 sm:top-4 right-3 sm:right-4 text-gray-600 hover:text-gray-800 transition-colors p-2 rounded-lg hover:bg-gray-100"
          aria-label="Close modal"
        >
          <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
          </svg>
        </button>

        <div className="flex items-center gap-3 sm:gap-4 mb-6 sm:mb-8 border-b pb-4">
          <span className="text-3xl sm:text-4xl">{icon}</span>
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-primary-600 font-rajdhani">{title}</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 max-h-[60vh] overflow-y-auto pr-2">
          {items.map((item, index) => (
            <div key={index} className="bg-gray-50 p-4 sm:p-5 rounded-xl border border-gray-200 hover:border-primary-300 transition-colors shadow-sm">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-2xl">{item.icon}</span>
                <h3 className="text-lg font-semibold text-gray-800">{item.title}</h3>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed">
                {item.description}
              </p>
              {item.benefits && (
                <div className="mt-3">
                  <h4 className="text-xs font-semibold text-health-600 uppercase tracking-wider mb-1">{t('modals.info.keyBenefits')}</h4>
                  <ul className="list-disc list-inside text-sm text-gray-600">
                    {item.benefits.map((benefit, i) => (
                      <li key={i}>{benefit}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-6 sm:mt-8 p-3 sm:p-4 bg-health-50 border border-health-200 rounded-lg">
          <p className="text-xs sm:text-sm text-health-800 text-center">
            {t('modals.info.note')}
          </p>
        </div>
      </div>
    </div>
  );
};
