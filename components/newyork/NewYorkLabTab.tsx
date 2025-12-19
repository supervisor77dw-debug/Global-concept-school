import React, { useState } from 'react';
import { GoogleGenAI, Type } from '@google/genai';
import type { CityModule, PitchPractice, NewYorkProgress } from '../../types';
import { useProgress } from '../../contexts/ProgressContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { checkNewYorkProgression } from './gamification';
import { LightBulbIcon, CheckIcon } from './Icons';

interface DetailedFeedback {
    clarity: { score: number; feedback: string; };
    pacing: { score: number; feedback: string; };
    confidence: { score: number; feedback: string; };
    overallScore: number;
    overallFeedback: string;
    actionableTips: string[];
}

const MetricDisplay: React.FC<{ label: string; score: number }> = ({ label, score }) => (
    <div>
        <div className="flex justify-between items-center mb-1">
            <span className="text-sm font-semibold text-gray-300">{label}</span>
            <span className="text-sm font-bold text-amber-400">{score}/100</span>
        </div>
        <div className="w-full bg-gray-700 rounded-full h-2">
            <div className="bg-amber-500 h-2 rounded-full" style={{ width: `${score}%` }}></div>
        </div>
    </div>
);

const NewYorkLabTab: React.FC<{ module: CityModule }> = ({ module }) => {
    const { t } = useLanguage();
    const { getProgress, updateModuleProgress } = useProgress();
    const progress = getProgress(module.id).newYorkProgress;

    const [pitchType, setPitchType] = useState<'elevator' | 'keynote'>('elevator');
    const [pitchText, setPitchText] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [lastResult, setLastResult] = useState<DetailedFeedback | null>(null);

    // ScoreRing component is defined inside to access the `t` hook
    const ScoreRing: React.FC<{ score: number }> = ({ score }) => {
        const radius = 60;
        const stroke = 8;
        const normalizedRadius = radius - stroke * 2;
        const circumference = normalizedRadius * 2 * Math.PI;
        const strokeDashoffset = circumference - (score / 100) * circumference;

        return (
            <div className="relative" style={{ width: radius * 2, height: radius * 2 }}>
                <svg
                    height={radius * 2}
                    width={radius * 2}
                    className="-rotate-90"
                >
                    <circle
                        stroke="currentColor"
                        className="text-gray-700"
                        fill="transparent"
                        strokeWidth={stroke}
                        r={normalizedRadius}
                        cx={radius}
                        cy={radius}
                    />
                    <circle
                        stroke="url(#scoreGradient)"
                        fill="transparent"
                        strokeWidth={stroke}
                        strokeDasharray={circumference + ' ' + circumference}
                        style={{ strokeDashoffset }}
                        strokeLinecap="round"
                        r={normalizedRadius}
                        cx={radius}
                        cy={radius}
                        className="transition-all duration-700 ease-in-out"
                    />
                     <defs>
                        <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" style={{ stopColor: '#FBBF24' }} /> 
                            <stop offset="100%" style={{ stopColor: '#F59E0B' }} />
                        </linearGradient>
                    </defs>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-4xl font-bold text-white">{score}</span>
                    <span className="text-xs text-gray-400 tracking-wider uppercase">{t('ny.lab.feedback.overallScore')}</span>
                </div>
            </div>
        );
    };

    const handleGenerateFeedback = async () => {
        if (!pitchText) return;
        setIsLoading(true);
        setError(null);
        setLastResult(null);

        const prompt = `You are a venture capitalist and pitch coach. Analyze this ${pitchType} pitch: "${pitchText}". Provide a detailed analysis with the following structure:
        1. Clarity: Score (0-100) and brief feedback.
        2. Pacing: Score (0-100) and brief feedback.
        3. Confidence: Score (0-100) and brief feedback on language used.
        4. Overall Score: A weighted average score.
        5. Overall Feedback: A summary paragraph.
        6. Actionable Tips: An array of 2-3 specific, actionable tips for improvement.`;

        try {
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
            const response = await ai.models.generateContent({
                model: "gemini-2.5-flash",
                contents: prompt,
                config: {
                    responseMimeType: "application/json",
                    responseSchema: {
                        type: Type.OBJECT,
                        properties: {
                            clarity: {
                                type: Type.OBJECT,
                                properties: { score: { type: Type.NUMBER }, feedback: { type: Type.STRING } },
                                required: ['score', 'feedback']
                            },
                            pacing: {
                                type: Type.OBJECT,
                                properties: { score: { type: Type.NUMBER }, feedback: { type: Type.STRING } },
                                required: ['score', 'feedback']
                            },
                            confidence: {
                                type: Type.OBJECT,
                                properties: { score: { type: Type.NUMBER }, feedback: { type: Type.STRING } },
                                required: ['score', 'feedback']
                            },
                            overallScore: { type: Type.NUMBER },
                            overallFeedback: { type: Type.STRING },
                            actionableTips: { type: Type.ARRAY, items: { type: Type.STRING } },
                        },
                        required: ['clarity', 'pacing', 'confidence', 'overallScore', 'overallFeedback', 'actionableTips']
                    }
                }
            });
            const result = JSON.parse(response.text);
            setLastResult(result);

            if (progress) {
                const newPitch: PitchPractice = {
                    id: new Date().toISOString(),
                    type: pitchType,
                    score: result.overallScore,
                    feedback: result.overallFeedback,
                    createdAt: new Date().toISOString(),
                };
                
                const nextProgress: NewYorkProgress = {
                    ...progress,
                    pitchesPracticed: [...progress.pitchesPracticed, newPitch],
                };

                const updates = checkNewYorkProgression(nextProgress);

                updateModuleProgress(module.id, {
                    newYorkProgress: {
                        ...nextProgress,
                        ...updates,
                    }
                });
            }
        } catch (err) {
            console.error(err);
            setError(t('ny.lab.error'));
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="animate-fade-in">
            <h2 className="text-2xl font-bold text-white mb-2">{t('ny.lab.title')}</h2>
            <p className="text-gray-400 mb-6">{t('ny.lab.subtitle')}</p>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                    <div className="bg-gray-800/50 border border-amber-400/10 rounded-lg p-6">
                        <div className="flex space-x-2 mb-4">
                            <button onClick={() => setPitchType('elevator')} className={`px-4 py-2 text-sm font-semibold rounded-full ${pitchType === 'elevator' ? 'bg-amber-500 text-black' : 'bg-gray-700 text-white'}`}>
                                {t('ny.lab.elevator')}
                            </button>
                            <button onClick={() => setPitchType('keynote')} className={`px-4 py-2 text-sm font-semibold rounded-full ${pitchType === 'keynote' ? 'bg-amber-500 text-black' : 'bg-gray-700 text-white'}`}>
                                {t('ny.lab.keynote')}
                            </button>
                        </div>
                        <textarea
                            value={pitchText}
                            onChange={e => setPitchText(e.target.value)}
                            placeholder={t('ny.lab.prompt', { type: pitchType })}
                            rows={12}
                            className="w-full p-3 bg-gray-900 border border-gray-700 rounded-lg focus:ring-amber-500 focus:border-amber-500"
                        />
                        <button onClick={handleGenerateFeedback} disabled={isLoading || !pitchText} className="mt-4 w-full bg-amber-500 text-black font-bold py-3 px-4 rounded-lg hover:bg-amber-400 disabled:opacity-50">
                            {isLoading ? t('ny.lab.analyzing') : t('ny.lab.cta')}
                        </button>
                        {error && <p className="text-red-500 text-center mt-4">{error}</p>}
                    </div>
                </div>
                
                <div>
                    {lastResult ? (
                        <div className="bg-gray-800/50 p-6 rounded-lg animate-fade-in border border-gray-700">
                            <h3 className="text-xl font-bold text-amber-400 mb-4">{t('ny.lab.feedback.title')}</h3>
                            
                            <div className="flex flex-col md:flex-row items-center gap-8 mb-6">
                                <div className="flex-shrink-0">
                                    <ScoreRing score={lastResult.overallScore} />
                                </div>
                                <div className="w-full flex-grow space-y-4">
                                    <MetricDisplay label={t('ny.lab.feedback.clarity')} score={lastResult.clarity.score} />
                                    <MetricDisplay label={t('ny.lab.feedback.pacing')} score={lastResult.pacing.score} />
                                    <MetricDisplay label={t('ny.lab.feedback.confidence')} score={lastResult.confidence.score} />
                                </div>
                            </div>
                            
                            <div className="mb-6 p-4 bg-gray-900/50 border-l-4 border-amber-500 rounded-r-lg">
                                <h4 className="font-semibold text-gray-300 mb-2">{t('ny.lab.feedback.summary')}</h4>
                                <p className="text-gray-400 text-sm italic">"{lastResult.overallFeedback}"</p>
                            </div>
                            
                            <div className="p-4 bg-gray-900/50 rounded-lg">
                                <h4 className="font-semibold text-gray-300 mb-3 flex items-center">
                                    <LightBulbIcon className="w-5 h-5 mr-2 text-amber-400" />
                                    {t('ny.lab.feedback.tipsTitle')}
                                </h4>
                                <ul className="space-y-2">
                                    {lastResult.actionableTips.map((tip, index) => (
                                        <li key={index} className="flex items-start">
                                            <CheckIcon className="w-4 h-4 mr-3 mt-1 text-green-400 flex-shrink-0" />
                                            <span className="text-gray-400 text-sm">{tip}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    ) : (
                         <div className="bg-gray-800/50 h-full flex flex-col items-center justify-center text-center p-6 rounded-lg border border-dashed border-gray-700">
                            <div className="p-4 bg-gray-700/50 rounded-full mb-4">
                                <LightBulbIcon className="w-12 h-12 text-gray-500" />
                            </div>
                            <h3 className="font-semibold text-white">Your Feedback Awaits</h3>
                            <p className="text-gray-500 text-sm mt-1">Submit your pitch to see a detailed analysis here.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default NewYorkLabTab;