// src/hooks/useNews.js
import { useState, useEffect, useCallback } from 'react';
import { fetchNews } from '../api/newsApi';
import toast from 'react-hot-toast';

export function useNews() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const getNews = useCallback(async (forceRefresh = false) => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchNews(forceRefresh);
      setArticles(data);
      if (forceRefresh) toast.success('News refreshed');
    } catch (err) {
      setError(err.message);
      toast.error(err.message || 'Failed to fetch news');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    getNews();
  }, [getNews]);

  return { articles, loading, error, getNews };
}
