import React from 'react';
import type { CityModule } from '../../types';
import { useLanguage } from '../../contexts/LanguageContext';

interface CertificateTabProps {
  module: CityModule;
  isUnlocked: boolean;
}

const CertificateTab: React.FC<CertificateTabProps> = ({ module, isUnlocked }) => {
  const { t } = useLanguage();

  if (!isUnlocked) {
    return (
      <div className="text-center p-8 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
        <h3 className="text-2xl font-bold mb-2 dark:text-gray-200">{t('certificate.lockedTitle')}</h3>
        <p className="text-gray-600 dark:text-gray-400">{t('certificate.lockedDescription')}</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center text-center">
      <div className="w-64 h-64 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex flex-col items-center justify-center p-4 shadow-2xl mb-8">
        <svg className="w-16 h-16 text-white mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
        <h3 className="text-xl font-bold text-white">{t('certificate.passed')}</h3>
        <p className="text-sm text-amber-100 mt-2">{t('certificate.module', { theme: module.theme })}</p>
      </div>
      
      <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-200">{t('certificate.congratulations')}</h2>
      <p className="text-gray-600 dark:text-gray-400 mt-2 mb-8 max-w-md">{t('certificate.body', { theme: module.theme })}</p>

      <div className="flex space-x-4">
        <button className="bg-gray-800 dark:bg-gray-200 text-white dark:text-gray-800 font-bold py-3 px-6 rounded-lg hover:bg-gray-900 dark:hover:bg-white transition-colors duration-300">
          {t('certificate.savePDF')}
        </button>
        <button className="bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-200 border border-gray-300 dark:border-gray-600 font-bold py-3 px-6 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors duration-300">
          {t('certificate.addToWallet')}
        </button>
      </div>
      <p className="text-xs text-gray-400 dark:text-gray-500 mt-4">{t('certificate.disabledNotice')}</p>
    </div>
  );
};

export default CertificateTab;
