
import React from 'react';
import type { CityModule } from '../../../types';
import { useLanguage } from '../../../contexts/LanguageContext';

const DubaiAssignmentsTab: React.FC<{ module: CityModule }> = ({ module }) => {
    const { t } = useLanguage();

    return (
        <div className="animate-fade-in">
            <h2 className="text-2xl font-bold text-white mb-2">Praxisaufgaben</h2>
            <p className="text-gray-400 mb-6">Setzen Sie die Theorie in die Praxis um.</p>
            <div className="bg-gray-800/50 p-6 rounded-lg border border-blue-400/20">
                <p className="text-gray-400">Hier können Sie Ihre Aufgaben wie den Mitarbeiterplan, das Organigramm und den Wachstumsplan-Pitch einreichen.</p>
                <button className="mt-4 bg-blue-600/50 text-blue-300 font-bold py-2 px-4 rounded-lg cursor-not-allowed">
                    Upload (Demnächst)
                </button>
            </div>
        </div>
    );
};

export default DubaiAssignmentsTab;
