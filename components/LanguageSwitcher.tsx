import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const LanguageSwitcher: React.FC = () => {
    const { language, setLanguage } = useLanguage();

    const switchLanguage = (lang: 'de' | 'en') => {
        setLanguage(lang);
    };

    return (
        <div className="flex items-center border border-gray-300 dark:border-gray-600 rounded-full p-0.5">
            <button
                onClick={() => switchLanguage('de')}
                className={`px-3 py-1 text-sm font-medium rounded-full transition-colors duration-300 ${language === 'de' ? 'bg-amber-600 text-white' : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700/50'}`}
                aria-pressed={language === 'de'}
            >
                DE
            </button>
            <button
                onClick={() => switchLanguage('en')}
                className={`px-3 py-1 text-sm font-medium rounded-full transition-colors duration-300 ${language === 'en' ? 'bg-amber-600 text-white' : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700/50'}`}
                aria-pressed={language === 'en'}
            >
                EN
            </button>
        </div>
    );
};

export default LanguageSwitcher;
