// src/api/newsApi.js
import { getCache, setCache } from '../utils/cache';

const CACHE_KEY = 'news_dashboard_cache';

export const fetchNews = async (forceRefresh = false) => {
  if (!forceRefresh) {
    const cached = getCache(CACHE_KEY, 15);
    if (cached) return cached;
  }

  try {
    // Using Spaceflight News API - perfectly fits the theme and requires NO API KEY!
    const url = 'https://api.spaceflightnewsapi.net/v4/articles/?limit=10';
    
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error('Failed to fetch space news');
    }

    const data = await response.json();
    
    // Map the Spaceflight News data to match our component structure
    const articles = data.results.map((article, index) => ({
      id: `${article.published_at}-${index}`,
      title: article.title,
      description: article.summary,
      url: article.url,
      urlToImage: article.image_url,
      source: article.news_site,
      author: article.news_site, // They don't typically provide author, using news site instead
      publishedAt: article.published_at
    }));

    setCache(CACHE_KEY, articles);
    return articles;
  } catch (err) {
    console.warn("Using mock news data because Spaceflight API failed.");
    // Fallback Mock Data just in case
    const mockArticles = [
      {
        id: "mock-1",
        title: "NASA Announces New Mission to the Moon",
        description: "The space agency has revealed its latest plans for lunar exploration, aiming for a launch next year.",
        url: "#",
        urlToImage: "https://images.unsplash.com/photo-1541185933-ef5d8ed016c2?auto=format&fit=crop&w=800&q=80",
        source: "Space News",
        author: "Jane Doe",
        publishedAt: new Date().toISOString()
      }
    ];
    return mockArticles;
  }
};
