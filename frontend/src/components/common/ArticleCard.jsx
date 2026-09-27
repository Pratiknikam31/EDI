// src/components/common/ArticleCard.jsx
import React from 'react';

export const ArticleCard = ({ article, onClick }) => {
  return (
    <div
      className="relative p-4 rounded-xl shadow-md bg-white/50 backdrop-blur-md border border-ayuBlue/20 hover:border-ayuGreen/50 transition-all duration-300 overflow-hidden cursor-pointer group"
      onClick={() => onClick(article)}
    >
      
      <div className="absolute inset-0 rounded-xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="absolute inset-0 rounded-xl shadow-glow-sm animate-pulse-glow"></div>
      </div>

      {article.thumbnail && (
        <img
          src={article.thumbnail}
          alt={article.title}
          className="w-full h-40 object-cover rounded-lg mb-4 relative z-10"
        />
      )}
      <span className="absolute top-6 right-6 px-3 py-1 bg-ayuGreen/20 text-ayuGreen text-xs font-semibold rounded-full relative z-10">
        {article.type}
      </span>
      <h3 className="text-xl font-rajdhani font-semibold text-ayuBlue mb-2 relative z-10">
        {article.title}
      </h3>
      <p className="text-ayuGrayText text-sm relative z-10">
        {article.excerpt}
      </p>
      <button className="mt-4 text-ayuGreen hover:underline text-sm relative z-10">Read More</button>
    </div>
  );
};
