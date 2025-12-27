'use client';

import React from 'react';
import { AnalysisResult } from '@/types';
import { ShieldCheck, ShieldAlert, TrendingUp, AlertTriangle } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

interface AnalysisResultProps {
    result: AnalysisResult;
    className?: string;
    onClose?: () => void;
}

const AnalysisResultDisplay: React.FC<AnalysisResultProps> = ({ result, className, onClose }) => {
    const isReal = result.realFakeScore >= 70;
    const isFake = result.realFakeScore <= 30;
    const isUncertain = !isReal && !isFake;

    const scoreColor = isReal ? 'text-green-600' : isFake ? 'text-red-600' : 'text-yellow-600';
    const scoreBg = isReal ? 'bg-green-50' : isFake ? 'bg-red-50' : 'bg-yellow-50';
    const scoreBorder = isReal ? 'border-green-200' : isFake ? 'border-red-200' : 'border-yellow-200';

    return (
        <div className={twMerge("bg-white dark:bg-zinc-900 rounded-xl shadow-lg border border-zinc-200 dark:border-zinc-800 p-6", className)}>
            <div className="flex items-start justify-between mb-6">
                <div>
                    <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                        AI Analysis Report
                    </h2>
                    <p className="text-sm text-zinc-500">Powered by Gemini 2.5 Flash</p>
                </div>
                {onClose && (
                    <button onClick={onClose} className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200">
                        &times;
                    </button>
                )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Score Section */}
                <div className={clsx("p-4 rounded-lg border flex flex-col items-center justify-center text-center", scoreBg, scoreBorder)}>
                    <div className="mb-2">
                        {isReal && <ShieldCheck size={48} className="text-green-600" />}
                        {isFake && <ShieldAlert size={48} className="text-red-600" />}
                        {isUncertain && <AlertTriangle size={48} className="text-yellow-600" />}
                    </div>
                    <div className={clsx("text-4xl font-black mb-1", scoreColor)}>
                        {result.realFakeScore}%
                    </div>
                    <div className="text-sm font-bold text-zinc-700 dark:text-zinc-300 uppercase tracking-wider mb-1">
                        {isReal ? 'LIKELY REAL' : isFake ? 'LIKELY FAKE' : 'UNCERTAIN'}
                    </div>
                    <div className="text-xs font-medium text-zinc-500 uppercase tracking-wider">
                        Confidence Score
                    </div>
                    <p className="mt-2 text-xs text-zinc-600 max-w-[80%]">
                        {result.confidenceJustification}
                    </p>
                </div>

                {/* Sentiment & Bias */}
                <div className="space-y-4">
                    <div className="bg-zinc-50 dark:bg-zinc-800/50 p-4 rounded-lg border border-zinc-100 dark:border-zinc-800">
                        <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">Sentiment & Bias</h3>
                        <div className="flex items-center gap-2 mb-2">
                            <span className="font-semibold text-zinc-700 dark:text-zinc-300">Sentiment:</span>
                            <span className={clsx(
                                "px-2 py-0.5 rounded text-xs font-medium",
                                result.sentiment === 'Positive' ? 'bg-green-100 text-green-700' :
                                    result.sentiment === 'Negative' ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-700'
                            )}>{result.sentiment}</span>
                        </div>
                        <div>
                            <span className="font-semibold text-zinc-700 dark:text-zinc-300">Potential Bias:</span>
                            <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">{result.bias}</p>
                        </div>
                    </div>

                    <div className="bg-zinc-50 dark:bg-zinc-800/50 p-4 rounded-lg border border-zinc-100 dark:border-zinc-800">
                        <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2 flex items-center gap-1">
                            <TrendingUp size={12} /> Predicted Outcome
                        </h3>
                        <p className="text-sm text-zinc-600 dark:text-zinc-400">
                            {result.prediction}
                        </p>
                    </div>
                </div>
            </div>

            <div className="mt-6 pt-6 border-t border-zinc-100 dark:border-zinc-800">
                <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-3">Executive Summary</h3>
                <p className="text-zinc-700 dark:text-zinc-300 text-sm leading-relaxed">
                    {result.summary}
                </p>
            </div>

            {result.entities.length > 0 && (
                <div className="mt-4 pt-4 border-t border-zinc-100 dark:border-zinc-800">
                    <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-3">Key Entities</h3>
                    <div className="flex flex-wrap gap-2">
                        {result.entities.map((entity, i) => (
                            <span key={i} className="px-2 py-1 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs rounded-md">
                                {entity}
                            </span>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default AnalysisResultDisplay;
