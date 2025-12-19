
import React from 'react';
import type { CityModule } from '../../../types';
import { useLanguage } from '../../../contexts/LanguageContext';
import { flags } from '../flags';

const DubaiSystemsTab: React.FC<{ module: CityModule }> = ({ module }) => {
    const { t } = useLanguage();

    return (
        <div className="animate-fade-in">
            <h2 className="text-2xl font-bold text-white mb-2">Strukturen & Systeme</h2>
            <p className="text-gray-400 mb-6">Skalierbare Prozesse für Ihr Unternehmen.</p>
            
            <div className="space-y-4">
                {flags.dubai.crm && (
                    <div className="bg-gray-800/50 p-4 rounded-lg border border-blue-400/20">
                        <h3 className="font-bold text-blue-300">Beauty CRM Light (Stub)</h3>
                        <p className="text-gray-500 text-sm mt-1">Hier wird eine vereinfachte Kundenverwaltung angezeigt.</p>
                    </div>
                )}
                {flags.dubai.pos && (
                     <div className="bg-gray-800/50 p-4 rounded-lg border border-blue-400/20">
                        <h3 className="font-bold text-blue-300">POS/Termin Light (Stub)</h3>
                        <p className="text-gray-500 text-sm mt-1">Demo für Rollen- und Rechtemodelle im Kassensystem.</p>
                    </div>
                )}
                 <div className="bg-gray-800/50 p-4 rounded-lg border border-blue-400/20">
                    <h3 className="font-bold text-blue-300">Controlling-Board (Stub)</h3>
                    <p className="text-gray-500 text-sm mt-1">Hier werden Ihre wichtigsten KPIs (Umsatz, Auslastung etc.) visualisiert.</p>
                </div>
            </div>
        </div>
    );
};

export default DubaiSystemsTab;
