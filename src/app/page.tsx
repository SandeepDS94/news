'use client';

import React, { useEffect, useState } from 'react';
import { getTopHeadlines, searchNews } from '@/lib/news';
import { analyzeNews } from '@/lib/groq';
import { Article, AnalysisResult } from '@/types';
import NewsCard from '@/components/NewsCard';
import AnalysisResultDisplay from '@/components/AnalysisResult';
import { Search, Loader2, Newspaper } from 'lucide-react';

export default function Home() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [analyzingArticleUrl, setAnalyzingArticleUrl] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [resultModalOpen, setResultModalOpen] = useState(false);
  const [manualText, setManualText] = useState('');
  const [isManualVerifying, setIsManualVerifying] = useState(false);

  useEffect(() => {
    loadHeadlines();
  }, []);

  const loadHeadlines = async () => {
    setLoading(true);
    const data = await getTopHeadlines();
    if (Array.isArray(data)) {
      setArticles(data.filter(a => a.urlToImage && a.title !== '[Removed]'));
    } else {
      setArticles([]);
    }
    setLoading(false);
  };

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    setLoading(true);
    const data = await searchNews(searchQuery);
    if (Array.isArray(data)) {
      setArticles(data.filter(a => a.urlToImage && a.title !== '[Removed]'));
    } else {
      setArticles([]);
    }
    setLoading(false);
  };

  const handleAnalyze = async (article: Article) => {
    setAnalyzingArticleUrl(article.url);
    setAnalysisResult(null);
    setResultModalOpen(true); // Open modal immediately to show loading state if desired, or wait. 
    // Actually better to show loading text in modal or just wait.

    // Construct text to analyze
    const textToAnalyze = `${article.title}\n\n${article.description || ''}\n\n${article.content || ''}`;

    const result = await analyzeNews(textToAnalyze);

    if (result) {
      setAnalysisResult(result);
      setResultModalOpen(true);
    }
    setAnalyzingArticleUrl(null);
  };

  const handleManualVerify = async () => {
    if (!manualText.trim()) return;

    setIsManualVerifying(true);
    setAnalysisResult(null);
    setResultModalOpen(true);

    try {
      const result = await analyzeNews(manualText);
      if (result) {
        setAnalysisResult(result);
      } else {
        // Handle error essentially by just closing or showing something else, 
        // but for now we expect analyzeNews to handle internal errors or return null.
        setResultModalOpen(false);
      }
    } catch (error) {
      console.error(error);
      setResultModalOpen(false);
    } finally {
      setIsManualVerifying(false);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 font-sans pb-20">
      {/* Navbar */}
      <header className="sticky top-0 z-10 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="bg-blue-600 p-1.5 rounded-lg">
                <Newspaper className="text-white" size={24} />
              </div>
              <h1 className="text-xl font-bold tracking-tight">VeriNews <span className="text-blue-600">AI</span></h1>
            </div>

            <form onSubmit={handleSearch} className="relative hidden md:block w-96">
              <input
                type="text"
                placeholder="Search breaking news..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-zinc-100 dark:bg-zinc-800 border-none rounded-full focus:ring-2 focus:ring-blue-500 transition-all text-sm"
              />
              <Search className="absolute left-3 top-2.5 text-zinc-400" size={16} />
            </form>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Mobile Search */}
        <div className="md:hidden mb-6">
          <form onSubmit={handleSearch} className="relative w-full">
            <input
              type="text"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl shadow-sm focus:ring-2 focus:ring-blue-500"
            />
            <Search className="absolute left-3 top-3.5 text-zinc-400" size={18} />
          </form>
        </div>

        {/* Manual Verification Section */}
        <div className="mb-10 bg-white dark:bg-zinc-900 rounded-2xl p-6 shadow-sm border border-zinc-200 dark:border-zinc-800">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            VeriNews Checker
            <span className="bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full text-xs font-medium">Powered by Google</span>
          </h2>
          <div className="flex flex-col gap-4">
            <textarea
              value={manualText}
              onChange={(e) => setManualText(e.target.value)}
              placeholder="Paste any news text or headline here to verify its credibility using Google Search..."
              className="w-full h-32 p-4 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none text-sm transition-all"
            />
            <div className="flex justify-end">
              <button
                onClick={handleManualVerify}
                disabled={!manualText.trim() || isManualVerifying}
                className="px-6 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center gap-2"
              >
                {isManualVerifying ? (
                  <>
                    <Loader2 className="animate-spin" size={16} /> Checking...
                  </>
                ) : (
                  'Check Real or Fake'
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Section Title */}
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold">
            {searchQuery ? `Search Results for "${searchQuery}"` : 'Top Headlines'}
          </h2>
          <button
            onClick={loadHeadlines}
            className="text-sm font-medium text-blue-600 hover:text-blue-700 hover:underline"
          >
            Refresh Board
          </button>
        </div>

        {/* Loader */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="animate-spin text-blue-600" size={48} />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((article, idx) => (
              <NewsCard
                key={`${article.url}-${idx}`}
                article={article}
                onAnalyze={handleAnalyze}
                isAnalyzing={analyzingArticleUrl === article.url}
              />
            ))}

            {articles.length === 0 && (
              <div className="col-span-full text-center py-20 text-zinc-500">
                No news articles found. Try a different search.
              </div>
            )}
          </div>
        )}
      </main>

      {/* Analysis Modal Overlay */}
      {resultModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="w-full max-w-4xl max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            {analysisResult ? (
              <AnalysisResultDisplay result={analysisResult} onClose={() => setResultModalOpen(false)} />
            ) : (
              <div className="bg-white dark:bg-zinc-900 p-8 rounded-xl shadow-lg flex flex-col items-center justify-center animate-in zoom-in-95 duration-200">
                <Loader2 className="animate-spin text-blue-600 mb-4" size={48} />
                <h3 className="text-lg font-semibold">Analyzing Content...</h3>
                <p className="text-zinc-500 text-sm mt-2 text-center max-w-xs">
                  Gemini AI is reading the article, checking facts, and detecting bias.
                </p>
              </div>
            )}
          </div>
          {/* Click outside to close (if result is shown) */}
          <div className="absolute inset-0 -z-10" onClick={() => analysisResult && setResultModalOpen(false)} />
        </div>
      )}
    </div>
  );
}
