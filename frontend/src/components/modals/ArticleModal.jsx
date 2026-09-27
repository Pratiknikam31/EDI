// src/components/modals/ArticleModal.jsx
import React from 'react';

export const ArticleModal = ({ article, onClose }) => {
  if (!article) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4">
      <div className="relative bg-white/80 backdrop-blur-md rounded-xl shadow-glow-md border border-ayuGreen/30 p-8 w-full max-w-3xl max-h-[90vh] overflow-y-auto custom-scrollbar">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-ayuGrayText hover:text-ayuBlue text-3xl font-bold"
        >
          &times;
        </button>
        <img
          src={article.thumbnail}
          alt={article.title}
          className="w-full h-64 object-cover rounded-lg mb-6"
        />
        <h2 className="text-4xl font-rajdhani font-bold text-ayuBlue mb-4">
          {article.title}
        </h2>
        <p className="text-ayuMidGray text-sm mb-6">Type: {article.type}</p>
        <div
          className="prose prose-lg text-ayuGrayText leading-relaxed"
          dangerouslySetInnerHTML={{ __html: article.fullContent }}
        ></div>
        <button
          onClick={onClose}
          className="mt-8 px-6 py-3 rounded-full bg-ayuBlue text-white font-semibold shadow-lg hover:bg-ayuBlue/80 transition-colors"
        >
          Close
        </button>
      </div>
    </div>
  );
};
