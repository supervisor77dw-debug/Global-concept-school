
import React from 'react';
import type { CityModule } from '../../../types';
import { useLanguage } from '../../../contexts/LanguageContext';
import { flags } from '../flags';

const DubaiPeopleTab: React.FC<{ module: CityModule }> = ({ module }) => {
    const { t } = useLanguage();

    return (
        <div className="animate-fade-in">
            <h2 className="text-2xl font-bold text-white mb-2">People & Recruiting</h2>
            <p className="text-gray-400 mb-6">Bauen Sie Ihr A-Player-Team auf.</p>
            
            {flags.dubai.recruiting ? (
                <div className="bg-gray-800/50 p-6 rounded-lg border border-blue-400/20">
                    <h3 className="font-bold text-blue-300">Recruiting Hub</h3>
                    <p className="text-gray-400 mt-2">Funktionen für Stellenausschreibungen, KI-Matching und Onboarding-Pläne werden hier erscheinen.</p>
                     <div className="mt-4 p-4 bg-gray-900/50 rounded-md">
                        <p className="text-sm text-gray-500">DSGVO-Hinweis: Stellen Sie sicher, dass Sie die Datenschutzbestimmungen einhalten, wenn Sie Bewerberdaten verarbeiten.</p>
                    </div>
                </div>
            ) : (
                <p className="text-gray-500">Recruiting Hub ist derzeit nicht aktiviert.</p>
            )}
        </div>
    );
};

export default DubaiPeopleTab;
