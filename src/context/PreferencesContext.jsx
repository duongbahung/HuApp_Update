import React, { createContext, useState, useContext } from 'react';
import { DICTIONARY } from '../services/i18n';

// Default Preferences
const DEFAULT_PREFERENCES = {
    language: 'vi', // Default to Vietnamese (MVP-3)
    watchlist_symbols: ['SJC', 'USDVND'],
    watchlist_topics: ['Policy', 'Gold'],
    alert_rules: [], // AlertRule[]
    notification_level: 'med' // low/med/high
};

const PreferencesContext = createContext();

export const PreferencesProvider = ({ children }) => {
    const [preferences, setPreferences] = useState(() => {
        // Basic persistence
        const saved = localStorage.getItem('user_prefs');
        return saved ? JSON.parse(saved) : DEFAULT_PREFERENCES;
    });

    const updatePreference = (key, value) => {
        setPreferences(prev => {
            const newState = { ...prev, [key]: value };
            localStorage.setItem('user_prefs', JSON.stringify(newState));
            return newState;
        });
    };

    const toggleWatchlistSymbol = (symbol) => {
        setPreferences(prev => {
            const list = prev.watchlist_symbols.includes(symbol)
                ? prev.watchlist_symbols.filter(s => s !== symbol)
                : [...prev.watchlist_symbols, symbol];
            const newState = { ...prev, watchlist_symbols: list };
            localStorage.setItem('user_prefs', JSON.stringify(newState));
            return newState;
        });
    };

    // Translation Helper
    const t = (key) => {
        const lang = preferences.language || 'vi';
        return DICTIONARY[lang][key] || key;
    };

    return (
        <PreferencesContext.Provider value={{ preferences, updatePreference, toggleWatchlistSymbol, t }}>
            {children}
        </PreferencesContext.Provider>
    );
};

export const usePreferences = () => {
    const context = useContext(PreferencesContext);
    if (!context) {
        throw new Error('usePreferences must be used within a PreferencesProvider');
    }
    return context;
};
