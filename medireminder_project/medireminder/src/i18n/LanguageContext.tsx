// LanguageContext - React Context for managing language state

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Language, translations, Translations } from './translations';

// Define the shape of our context
interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations;
}

// Create the context with a default value
const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Language provider component
interface LanguageProviderProps {
  children: ReactNode;
}

export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  // Initialize with English as default, or use stored preference
  const [language, setLanguageState] = useState<Language>(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('medireminder-language');
      if (stored === 'en' || stored === 'th') {
        return stored;
      }
    }
    return 'en';
  });

  // Update localStorage when language changes
  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    if (typeof window !== 'undefined') {
      localStorage.setItem('medireminder-language', lang);
    }
  };

  // Get the translations for the current language
  const t = translations[language];

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

// Custom hook to use the language context
export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

// Small inline SVG flags (emoji flags show as letters on Windows).
// Both use a 3:2 box so the two buttons are the same size.
const US_STARS = [1.08, 3.23, 5.38, 7.54, 9.69].flatMap((cy, row) =>
  (row % 2 === 0 ? [1.5, 4.5, 7.5, 10.5] : [3, 6, 9]).map((cx) => [cx, cy] as const)
);

const UsFlag: React.FC = () => (
  <svg viewBox="0 0 30 20" className="block w-[30px] h-5" aria-hidden="true" focusable="false">
    <rect width="30" height="20" fill="#FFFFFF" />
    <path
      fill="#B22234"
      d="M0 0h30v1.538H0zm0 3.077h30v1.538H0zm0 3.077h30v1.538H0zm0 3.077h30v1.538H0zm0 3.077h30v1.538H0zm0 3.077h30v1.538H0zm0 3.077h30v1.538H0z"
    />
    <rect width="12" height="10.769" fill="#3C3B6E" />
    <g fill="#FFFFFF">
      {US_STARS.map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="0.55" />
      ))}
    </g>
  </svg>
);

const ThaiFlag: React.FC = () => (
  <svg viewBox="0 0 30 20" className="block w-[30px] h-5" aria-hidden="true" focusable="false">
    <rect width="30" height="20" fill="#A51931" />
    <rect y="3.333" width="30" height="13.333" fill="#F4F5F8" />
    <rect y="6.667" width="30" height="6.667" fill="#2D2A4A" />
  </svg>
);

const LANGUAGE_OPTIONS: { code: Language; label: string; Flag: React.FC }[] = [
  { code: 'en', label: 'English', Flag: UsFlag },
  { code: 'th', label: 'ภาษาไทย', Flag: ThaiFlag },
];

// Language switcher component for UI: a US flag (English) and a Thai flag (ภาษาไทย)
export const LanguageSwitcher: React.FC = () => {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex items-center space-x-2">
      {LANGUAGE_OPTIONS.map(({ code, label, Flag }) => {
        const active = language === code;
        return (
          <button
            key={code}
            type="button"
            onClick={() => setLanguage(code)}
            aria-label={label}
            aria-pressed={active}
            lang={code}
            className={`px-3 py-1.5 rounded-lg transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
              active
                ? 'bg-primary shadow-md'
                : 'bg-gray-100 hover:bg-gray-200'
            }`}
          >
            <span className="block overflow-hidden rounded-[3px] ring-1 ring-black/10">
              <Flag />
            </span>
          </button>
        );
      })}
    </div>
  );
};