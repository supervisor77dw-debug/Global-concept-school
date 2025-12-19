import React from 'react';
import type { CityModule } from '../../types';
import { useLanguage } from '../../contexts/LanguageContext';
import { SparklesIcon, ChevronRightIcon } from './Icons';

const BrusselsAiSuiteTab: React.FC<{ module: CityModule }> = ({ module }) => {
    const { t } = useLanguage();

    const tools = [
        {
            title: t('brussels.ai_suite.self_check.title'),
            desc: t('brussels.ai_suite.self_check.desc'),
        },
        {
            title: t('brussels.ai_suite.pitch_coach.title'),
            desc: t('brussels.ai_suite.pitch_coach.desc'),
        },
        {
            title: t('brussels.ai_suite.spotlight_engine.title'),
            desc: t('brussels.ai_suite.spotlight_engine.desc'),
        },
    ];

    return (
        <div className="animate-fade-in">
            <h2 className="text-2xl font-bold text-white mb-2">{t('brussels.ai_suite.title')}</h2>
            <p className="text-gray-400 mb-6">{t('brussels.ai_suite.subtitle')}</p>
            
            <div className="space-y-4">
                {tools.map((tool, index) => (
                    <button key={index} className="w-full bg-gray-800/50 border border-blue-400/20 rounded-lg p-5 text-left flex justify-between items-center hover:bg-gray-800 transition-colors">
                        <div className="flex items-center">
                            <div className="p-2 bg-blue-500/20 rounded-full mr-4">
                                <SparklesIcon className="w-6 h-6 text-blue-400"/>
                            </div>
                            <div>
                                <h3 className="font-bold text-white">{tool.title}</h3>
                                <p className="text-sm text-gray-400">{tool.desc}</p>
                            </div>
                        </div>
                        <ChevronRightIcon className="w-6 h-6 text-gray-500"/>
                    </button>
                ))}
            </div>
        </div>
    );
};

export default BrusselsAiSuiteTab;
