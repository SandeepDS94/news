'use client';

import React from 'react';
import { Article } from '@/types';
import { formatDistanceToNow } from 'date-fns'; // I need to install or avoid date-fns. I'll use standard date for now to avoid dep.
import { ExternalLink, BrainCircuit } from 'lucide-react';
import Image from 'next/image';

interface NewsCardProps {
    article: Article;
    onAnalyze: (article: Article) => void;
    isAnalyzing: boolean;
}

const NewsCard: React.FC<NewsCardProps> = ({ article, onAnalyze, isAnalyzing }) => {
    const formattedDate = new Date(article.publishedAt).toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
    });

    return (
        <div className="bg-white dark:bg-zinc-900 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-zinc-200 dark:border-zinc-800 flex flex-col h-full">
            <div className="relative h-48 w-full bg-zinc-100 dark:bg-zinc-800">
                {article.urlToImage ? (
                    <Image
                        src={article.urlToImage}
                        alt={article.title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                ) : (
                    <div className="flex items-center justify-center h-full text-zinc-400">
                        No Image
                    </div>
                )}
            </div>

            <div className="p-4 flex flex-col flex-grow">
                <div className="flex items-center justify-between mb-2 text-xs text-zinc-500 dark:text-zinc-400">
                    <span className="font-medium text-blue-600 dark:text-blue-400">{article.source.name}</span>
                    <span>{formattedDate}</span>
                </div>

                <h3 className="text-lg font-semibold mb-2 line-clamp-2 text-zinc-900 dark:text-zinc-100 leading-tight">
                    <a href={article.url} target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 transition-colors">
                        {article.title}
                    </a>
                </h3>

                <p className="text-sm text-zinc-600 dark:text-zinc-400 line-clamp-3 mb-4 flex-grow">
                    {article.description || article.content}
                </p>

                <div className="flex items-center justify-between mt-auto pt-4 border-t border-zinc-100 dark:border-zinc-800">
                    <a
                        href={article.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center text-xs font-medium text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors"
                    >
                        Read Full Story <ExternalLink size={12} className="ml-1" />
                    </a>

                    <button
                        onClick={() => onAnalyze(article)}
                        disabled={isAnalyzing}
                        className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white text-xs font-semibold rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {isAnalyzing ? (
                            <>Analyzing...</>
                        ) : (
                            <>
                                <BrainCircuit size={14} />
                                Check Real/Fake
                            </>
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default NewsCard;
