
import React from 'react';
import type { CityModule } from '../../../types';
import { useLanguage } from '../../../contexts/LanguageContext';

const DubaiLeadershipTab: React.FC<{ module: CityModule }> = ({ module }) => {
    const { t } = useLanguage();

    return (
        <div className="animate-fade-in">
            <h2 className="text-2xl font-bold text-white mb-2">Leadership & Teamkultur</h2>
            <p className="text-gray-400 mb-6">Führen Sie Ihr Team zum Erfolg.</p>
            <div className="bg-gray-800/50 p-6 rounded-lg border border-blue-400/20">
                <p className="text-gray-400">Lektionen zu Feedback, Zielsetzung und Konfliktlösung werden hier verfügbar sein.</p>
            </div>
        </div>
    );
};

export default DubaiLeadershipTab;
