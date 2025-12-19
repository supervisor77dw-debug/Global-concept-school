import React from 'react';
import { useLanguage } from '../../../contexts/LanguageContext';
import { MoonIcon } from '../Icons';

const Slowdown: React.FC = () => {
    const { t } = useLanguage();

    return (
        <details className="bg-gray-900/50 p-4 rounded-lg border border-gray-700 open:border-cyan-400/50 transition-colors">
            <summary className="cursor-pointer text-sm font-bold text-gray-300 flex items-center list-none">
                <MoonIcon className="w-5 h-5 mr-2 text-cyan-400" />
                {t('ibiza.slowdown.title')} (3-5 min)
            </summary>
            <div className="mt-3 pl-7 text-sm text-gray-400 space-y-2">
                <p>1. Gentle stretching (neck, shoulders, back)</p>
                <p>2. 4-7-8 Breathing exercise</p>
                <p>3. Mini-meditation with positive affirmations</p>
            </div>
        </details>
    );
};

export default Slowdown;
