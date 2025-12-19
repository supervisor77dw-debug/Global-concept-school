
import React from 'react';
import type { CityModule } from '../../../types';
import { useLanguage } from '../../../contexts/LanguageContext';
import BreakEvenCalculator from '../components/BreakEvenCalculator';

const DubaiFinanceTab: React.FC<{ module: CityModule }> = ({ module }) => {
    const { t } = useLanguage();

    return (
        <div className="animate-fade-in space-y-8">
            <div>
                <h2 className="text-2xl font-bold text-white mb-2">Finanzplanung</h2>
                <p className="text-gray-400">Beherrschen Sie die Zahlen hinter Ihrem Erfolg.</p>
            </div>
            
            <BreakEvenCalculator />

            <div className="bg-gray-800/50 p-6 rounded-lg border border-blue-400/20">
                <h3 className="font-bold text-blue-300">Zukünftige Tools</h3>
                <p className="text-gray-400 mt-2">Tools für Umsatzprognosen und Zeit-Wert-Berechnungen werden hier hinzugefügt.</p>
            </div>
        </div>
    );
};

export default DubaiFinanceTab;
