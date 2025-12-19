import React from 'react';
import { useLanguage } from '../../../contexts/LanguageContext';

const BerlinInvoiceDesignerTab: React.FC = () => {
    const { t } = useLanguage();
    return (
        <div className="animate-fade-in">
            <h2 className="text-2xl font-bold text-white">{t('berlin_addon.invoiceDesigner.title')}</h2>
            <p className="text-gray-400 mt-2 mb-6">{t('berlin_addon.invoiceDesigner.subtitle')}</p>
            <div className="bg-gray-800/50 p-6 rounded-lg border border-gray-700">
                <p className="text-gray-300">{t('berlin_addon.invoiceDesigner.description')}</p>
                <div className="mt-4 grid grid-cols-2 gap-4">
                    <input type="text" placeholder={t('berlin_addon.invoiceDesigner.logoPlaceholder')} className="bg-gray-700 p-2 rounded" />
                    <input type="color" defaultValue="#FFD700" className="bg-gray-700 p-1 rounded" />
                </div>
                <button className="mt-4 bg-green-600 text-white font-bold py-2 px-4 rounded-lg">
                     {t('berlin_addon.invoiceDesigner.cta')}
                </button>
            </div>
        </div>
    );
};

export default BerlinInvoiceDesignerTab;