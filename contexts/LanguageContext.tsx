

import React, { createContext, useState, useEffect, useCallback, useContext } from 'react';

type Language = 'de' | 'en';

interface LanguageContextType {
    language: Language;
    setLanguage: (language: Language) => void;
    t: (key: string, replacements?: Record<string, string>) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const flattenKeys = (obj: Record<string, any>, prefix = ''): Record<string, string> => {
    return Object.keys(obj).reduce((acc, k) => {
        const pre = prefix.length ? prefix + '.' : '';
        if (typeof obj[k] === 'object' && obj[k] !== null && !Array.isArray(obj[k])) {
            Object.assign(acc, flattenKeys(obj[k], pre + k));
        } else {
            acc[pre + k] = String(obj[k]);
        }
        return acc;
    }, {} as Record<string, string>);
};

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [language, setLanguage] = useState<Language>('de');
    const [translations, setTranslations] = useState<Record<string, string>>({});
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchTranslations = async () => {
            setIsLoading(true);
            try {
                const response = await fetch(`/locales/${language}.json`);
                if (!response.ok) {
                    throw new Error(`Could not load ${language}.json`);
                }
                const data = await response.json();
                setTranslations(flattenKeys(data));
            } catch (error) {
                console.error('Failed to fetch translations:', error);
                // Fallback to English if the selected language fails to load
                if (language !== 'en') {
                    const fallbackResponse = await fetch('/locales/en.json');
                    if (fallbackResponse.ok) {
                        const fallbackData = await fallbackResponse.json();
                        setTranslations(flattenKeys(fallbackData));
                    }
                }
            } finally {
                setIsLoading(false);
            }
        };
        fetchTranslations();
    }, [language]);

    const t = useCallback((key: string, replacements?: Record<string, string>): string => {
        let translation = translations[key] || key;
        if (replacements) {
            Object.keys(replacements).forEach(placeholder => {
                translation = translation.replace(`{${placeholder}}`, replacements[placeholder]);
            });
        }
        return translation;
    }, [translations]);

    // Do not render children until initial translations are loaded
    if (isLoading) {
        return null;
    }

    return (
        <LanguageContext.Provider value={{ language, setLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => {
    const context = useContext(LanguageContext);
    if (context === undefined) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
};