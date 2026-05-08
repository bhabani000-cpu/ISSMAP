// src/pages/Dashboard.jsx
import React, { useState, useMemo } from 'react';
import Navbar from '../components/Navbar';
import ISSStats from '../components/ISSStats';
import ISSMap from '../components/ISSMap';
import SpeedChart from '../components/SpeedChart';
import NewsSection from '../components/NewsSection';
import Chatbot from '../components/Chatbot';
import FloatingButton from '../components/FloatingButton';
import Loader from '../components/Loader';
import ErrorBox from '../components/ErrorBox';

import { useISS } from '../hooks/useISS';
import { useNews } from '../hooks/useNews';

export default function Dashboard() {
  const [isChatbotOpen, setIsChatbotOpen] = useState(false);
  
  const { 
    data: issData, 
    history: issHistory, 
    speedHistory, 
    loading: issLoading, 
    error: issError, 
    fetchLocation,
    autoRefresh,
    setAutoRefresh
  } = useISS();
  
  const { 
    articles: newsArticles, 
    loading: newsLoading, 
    error: newsError, 
    getNews 
  } = useNews();

  const dashboardData = useMemo(() => ({
    iss: issData,
    news: newsArticles
  }), [issData, newsArticles]);

  return (
    <div className="min-h-screen pb-20">
      <div className="container mx-auto px-4 max-w-7xl">
        <Navbar />
        
        {/* ISS Section */}
        <section className="mb-8 relative z-0">
          {issLoading && !issData ? (
            <Loader text="Establishing connection to ISS..." />
          ) : issError && !issData ? (
            <ErrorBox message={issError} onRetry={fetchLocation} />
          ) : (
            <>
              <ISSStats 
                data={issData} 
                historyCount={issHistory.length} 
                onRefresh={fetchLocation}
                autoRefresh={autoRefresh}
                setAutoRefresh={setAutoRefresh}
              />
              
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 relative z-0">
                <div className="lg:col-span-2">
                  <ISSMap data={issData} history={issHistory} />
                </div>
                <div className="glass-card p-4 sm:p-6 rounded-2xl flex flex-col">
                  <h3 className="text-lg font-bold mb-4 dark:text-white">ISS Speed Trend</h3>
                  <div className="flex-1 min-h-[300px]">
                    <SpeedChart data={speedHistory} />
                  </div>
                </div>
              </div>
            </>
          )}
        </section>

        {/* News Section */}
        <section className="mb-12 h-[600px] max-h-[80vh]">
          {newsLoading && newsArticles.length === 0 ? (
            <Loader text="Fetching latest news..." />
          ) : newsError && newsArticles.length === 0 ? (
            <ErrorBox message={newsError} onRetry={() => getNews(true)} />
          ) : (
            <NewsSection articles={newsArticles} onRefresh={() => getNews(true)} />
          )}
        </section>
      </div>

      <Chatbot isOpen={isChatbotOpen} dashboardData={dashboardData} />
      <FloatingButton isOpen={isChatbotOpen} onClick={() => setIsChatbotOpen(!isChatbotOpen)} />
    </div>
  );
}
