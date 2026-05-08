// src/components/NewsSection.jsx
import React, { useState, useMemo } from 'react';
import { Search } from 'lucide-react';
import NewsCard from './NewsCard';

export default function NewsSection({ articles, onRefresh }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('date'); // 'date' or 'source'

  const filteredAndSortedArticles = useMemo(() => {
    let result = [...articles];

    // Filter
    if (searchTerm) {
      const lowerTerm = searchTerm.toLowerCase();
      result = result.filter(a => 
        (a.title && a.title.toLowerCase().includes(lowerTerm)) ||
        (a.source && a.source.toLowerCase().includes(lowerTerm)) ||
        (a.author && a.author.toLowerCase().includes(lowerTerm))
      );
    }

    // Sort
    if (sortBy === 'date') {
      result.sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt));
    } else if (sortBy === 'source') {
      result.sort((a, b) => (a.source || '').localeCompare(b.source || ''));
    }

    return result;
  }, [articles, searchTerm, sortBy]);

  return (
    <div className="flex flex-col h-full bg-white/50 dark:bg-slate-800/50 rounded-2xl p-4 sm:p-6 border border-slate-200 dark:border-slate-700">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold dark:text-white">Breaking News</h2>
        <button
          onClick={onRefresh}
          className="px-4 py-1.5 text-sm font-medium bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 rounded-lg shadow-sm border border-slate-200 dark:border-slate-600 transition-colors dark:text-slate-200"
        >
          Refresh
        </button>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input
            type="text"
            placeholder="Search title, source, author..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand dark:text-white"
          />
        </div>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="px-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand dark:text-white sm:w-40"
        >
          <option value="date">Sort by Date</option>
          <option value="source">Sort by Source</option>
        </select>
      </div>

      <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
        {filteredAndSortedArticles.length > 0 ? (
          filteredAndSortedArticles.map((article, idx) => (
            <NewsCard key={article.id} article={article} index={idx} />
          ))
        ) : (
          <div className="flex items-center justify-center h-40 text-slate-500 dark:text-slate-400">
            No articles found matching your search.
          </div>
        )}
      </div>
    </div>
  );
}
