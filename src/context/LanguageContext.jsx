import { createContext, useState, useContext } from 'react';
import en from '../content/en.json';
import te from '../content/te.json';

const LanguageContext = createContext();

const languages = { en, te };

export function LanguageProvider({ children }) {
    const [language, setLanguage] = useState('en');

    // Helper to get nested translation keys e.g. "header.home"
    const t = (key) => {
        const keys = key.split('.');

        const getVal = (langObj) => {
            let value = langObj;
            for (const k of keys) {
                if (value && value[k] !== undefined) {
                    value = value[k];
                } else {
                    return undefined;
                }
            }
            return value;
        };

        // Try current language
        let value = getVal(languages[language]);

        // Fallback to English if not found (and current isn't English)
        if (value === undefined && language !== 'en') {
            value = getVal(languages['en']);
        }

        // Return value or key if absolutely nothing found
        return value !== undefined ? value : key;
    };

    // Toggle language function
    const toggleLanguage = () => {
        setLanguage((prev) => (prev === 'en' ? 'te' : 'en'));
    };

    // Set specific language
    const setLang = (lang) => {
        if (languages[lang]) {
            setLanguage(lang);
        }
    }

    return (
        <LanguageContext.Provider value={{ language, setLanguage: setLang, toggleLanguage, t }}>
            <div lang={language} style={{ height: '100%', display: 'contents' }}>
                {children}
            </div>
        </LanguageContext.Provider>
    );
}

// eslint-disable-next-line react-refresh/only-export-components
export const useLanguage = () => useContext(LanguageContext);
