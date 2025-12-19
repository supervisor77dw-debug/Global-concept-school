
import React from 'react';
import { useLanguage } from '../../../contexts/LanguageContext';
import { DubaiLogoIcon } from '../Icons';

const EliteCard: React.FC = () => {
    const { t } = useLanguage();

    return (
        <div className="w-full max-w-sm rounded-xl overflow-hidden shadow-2xl shadow-blue-500/20 border border-blue-400/30">
            <div className="bg-gradient-to-br from-gray-900 to-black p-6 relative">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre-v2.png')] opacity-10"></div>
                <div className="relative z-10">
                    <div className="flex justify-between items-start">
                        <div>
                            <h3 className="font-bold text-lg text-white">{t('dubai.certificate.eliteCard')}</h3>
                            <p className="text-xs text-blue-300">Prestige Paris - Global Concept School</p>
                        </div>
                        <DubaiLogoIcon className="w-10 h-10 text-white" />
                    </div>
                    <div className="mt-8">
                        <p className="text-xs text-gray-400">Future CEO</p>
                        <p className="text-xl font-semibold text-white tracking-wider">Your Name Here</p>
                    </div>
                    <div className="mt-4 flex justify-between items-end">
                        <div>
                            <p className="text-xs text-gray-400">Date Issued</p>
                            <p className="text-sm font-mono text-white">{new Date().toLocaleDateString()}</p>
                        </div>
                        <div className="text-right">
                             <p className="text-xs text-gray-400">Status</p>
                            <p className="text-sm font-bold text-blue-400">VERIFIED</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EliteCard;
