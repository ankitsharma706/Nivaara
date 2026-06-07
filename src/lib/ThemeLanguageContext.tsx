/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { dbStore } from './dbStore';
import { en } from '../locales/en';
import { hi } from '../locales/hi';

export type AccentType = 'rose' | 'lavender' | 'mint' | 'gold' | 'blush' | 'sage';
export type LanguageType = 'EN' | 'HI';

interface ThemeLanguageContextType {
  themeAccent: AccentType;
  setThemeAccent: (accent: AccentType) => void;
  language: LanguageType;
  setLanguage: (lang: LanguageType) => void;
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  t: (key: string) => string;
}

const ACCENT_COLORS: Record<AccentType, string> = {
  rose: '#C4789E',
  lavender: '#9B84C4',
  mint: '#6EC4A7',
  gold: '#D4A847',
  blush: '#E8A0B4',
  sage: '#7BA888'
};

const ACCENT_LIGHTS: Record<AccentType, string> = {
  rose: 'rgba(196, 120, 158, 0.1)',
  lavender: 'rgba(155, 132, 196, 0.1)',
  mint: 'rgba(110, 196, 167, 0.1)',
  gold: 'rgba(212, 168, 71, 0.1)',
  blush: 'rgba(232, 160, 180, 0.1)',
  sage: 'rgba(123, 168, 136, 0.1)'
};

const ThemeLanguageContext = createContext<ThemeLanguageContextType | undefined>(undefined);

export const ThemeLanguageProvider = ({ children }: { children: ReactNode }) => {
  const prefs = dbStore.getPreferences();
  
  const [themeAccent, setThemeState] = useState<AccentType>(prefs.theme_accent || 'rose');
  const [language, setLangState] = useState<LanguageType>(prefs.language || 'EN');
  const [darkMode, setDarkModeState] = useState(() => {
    return localStorage.getItem('niv_darkMode') === 'true';
  });

  // Apply colors to root dynamically
  useEffect(() => {
    const rawColor = ACCENT_COLORS[themeAccent];
    const rawLight = ACCENT_LIGHTS[themeAccent];
    
    document.documentElement.style.setProperty('--accent', rawColor);
    document.documentElement.style.setProperty('--accent-light', rawLight);

    // Persist to local preferences cache
    dbStore.updatePreferences({ theme_accent: themeAccent });
  }, [themeAccent]);

  useEffect(() => {
    dbStore.updatePreferences({ language });
  }, [language]);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const setThemeAccent = (accent: AccentType) => {
    setThemeState(accent);
  };

  const setLanguage = (lang: LanguageType) => {
    setLangState(lang);
  };

  const setDarkMode = (val: boolean) => {
    setDarkModeState(val);
    localStorage.setItem('niv_darkMode', String(val));
  };

  const t = (key: string): string => {
    const lookup = language === 'EN' ? en : hi;
    const value = (lookup as Record<string, string>)[key];
    if (value !== undefined) {
      return value;
    }
    // Return key or fallback to a readable form if not translated
    return key.split('.').pop() || key;
  };

  return (
    <ThemeLanguageContext.Provider value={{ themeAccent, setThemeAccent, language, setLanguage, darkMode, setDarkMode, t }}>
      {children}
    </ThemeLanguageContext.Provider>
  );
};

export const useThemeLanguage = () => {
  const context = useContext(ThemeLanguageContext);
  if (!context) {
    throw new Error('useThemeLanguage must be used within a ThemeLanguageProvider');
  }
  return context;
};
