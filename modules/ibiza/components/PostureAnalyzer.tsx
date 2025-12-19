import React, { useState } from 'react';
import { useLanguage } from '../../../contexts/LanguageContext';
import { analyzePosture } from '../services/postureAI';

interface PostureAnalyzerProps {
    score: number;
}

const PostureAnalyzer: React.FC<PostureAnalyzerProps> = ({ score }) => {
    const { t } = useLanguage();
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [feedback, setFeedback] = useState<string | null>(null);

    const handleAnalyze = async () => {
        setIsAnalyzing(true);
        const result = await analyzePosture(); // Mock AI service call
        setFeedback(result.feedback);
        setIsAnalyzing(false);
    };

    return (
        <div className="bg-gray-800/50 p-5 rounded-lg border border-gray-700">
            <h4 className="font-semibold text-gray-300 mb-2">{t('ibiza.profile.posture_analyzer')}</h4>
            <p className="text-gray-400 text-sm">Last Score: <span className="font-bold text-cyan-400">{score}/100</span></p>
            {feedback && <p className="text-xs text-amber-300 italic mt-2">Feedback: "{feedback}"</p>}
            <button 
                onClick={handleAnalyze} 
                disabled={isAnalyzing}
                className="mt-3 bg-cyan-500/20 text-cyan-300 text-sm font-bold py-2 px-3 rounded-lg hover:bg-cyan-500/30 w-full disabled:opacity-50">
                {isAnalyzing ? 'Analyzing...' : t('ibiza.profile.analyze_cta')}
            </button>
        </div>
    );
};

export default PostureAnalyzer;
