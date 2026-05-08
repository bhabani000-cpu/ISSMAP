// src/components/NewsCard.jsx
import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { formatDate } from '../utils/formatters';

export default function NewsCard({ article, index }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className={`glass-card mb-3 transition-all duration-300 overflow-hidden ${expanded ? 'shadow-md border-brand/50' : 'hover:border-slate-300 dark:hover:border-slate-600'}`}>
      <div 
        className="p-4 flex items-start gap-4 cursor-pointer"
        onClick={() => setExpanded(!expanded)}
      >
        <div className="relative flex-shrink-0 w-16 h-16 sm:w-24 sm:h-20 rounded-md overflow-hidden bg-slate-200 dark:bg-slate-700">
          {article.urlToImage ? (
            <img 
              src={article.urlToImage} 
              alt={article.title} 
              className="w-full h-full object-cover"
              onError={(e) => { e.target.style.display = 'none'; }}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-slate-400">No Img</div>
          )}
          <div className="absolute top-0 left-0 bg-brand text-white text-xs font-bold px-1.5 py-0.5 rounded-br-md z-10">
            {index + 1}
          </div>
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1 text-xs font-medium text-brand">
            <span className="uppercase tracking-wider truncate">{article.source}</span>
            <span className="text-slate-400 dark:text-slate-500">•</span>
            <span className="text-slate-500 dark:text-slate-400 whitespace-nowrap">{formatDate(article.publishedAt)}</span>
          </div>
          <h3 className={`font-bold text-slate-800 dark:text-slate-100 leading-tight ${expanded ? '' : 'line-clamp-2'}`}>
            {article.title}
          </h3>
        </div>
        
        <button className="p-1.5 text-brand bg-brand/10 hover:bg-brand/20 rounded-md transition-colors flex-shrink-0">
          {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
      </div>

      <div className={`px-4 overflow-hidden transition-all duration-300 ease-in-out ${expanded ? 'max-h-96 pb-4 opacity-100' : 'max-h-0 opacity-0'}`}>
        <p className="text-slate-600 dark:text-slate-300 text-sm mb-4">
          {article.description || 'No description available for this article.'}
        </p>
        <div className="flex justify-between items-center text-xs">
          <span className="text-slate-500 dark:text-slate-400 font-medium">
            By {article.author || 'Unknown Author'}
          </span>
          <a 
            href={article.url} 
            target="_blank" 
            rel="noopener noreferrer"
            className="px-4 py-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-lg font-medium hover:bg-slate-800 dark:hover:bg-slate-100 transition-colors"
            onClick={(e) => e.stopPropagation()}
          >
            Read Full Article
          </a>
        </div>
      </div>
    </div>
  );
}
