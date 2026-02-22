// context/ThemeContext.tsx
import React, { createContext, useContext, useState } from 'react';
import { useColorScheme } from 'react-native';
import { Colors } from './theme'; // Importando do arquivo ao lado

type ThemeType = 'light' | 'dark';

interface ThemeContextData {
    theme: ThemeType;
    colors: typeof Colors.light;
    isDark: boolean;
    toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextData>({} as ThemeContextData);

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
    const deviceTheme = useColorScheme();
    const [theme, setTheme] = useState<ThemeType>(deviceTheme || 'dark');

    const toggleTheme = () => {
        setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
    };

    return (
        <ThemeContext.Provider value={{
            theme,
            colors: Colors[theme],
            isDark: theme === 'dark',
            toggleTheme
        }}>
            {children}
        </ThemeContext.Provider>
    );
};

// Hook que você usou no seu RootLayout
export const useTheme = () => useContext(ThemeContext);