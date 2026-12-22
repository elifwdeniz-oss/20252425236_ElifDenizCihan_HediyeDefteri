import React, {createContext, ReactNode, useContext, useEffect, useState} from 'react'
import AsyncStorage from "@react-native-async-storage/async-storage";

export interface ColorScheme {
    bg: string;
    surface: string;
    text: string;
    textMuted: string;
    border: string;
    primary: string;
    accent: string;
    success: string;
    warning: string;
    danger: string;
    shadow: string;
    gradients: {
        background: [string, string];
        surface: [string, string];
        primary: [string, string];
        success: [string, string];
        warning: [string, string];
        danger: [string, string];
        muted: [string, string];
        accent: [string, string];
        empty: [string, string];
    };
    backgrounds: {
        input: string;
        editInput: string;
    };
    statusBarStyle: "light-content" | "dark-content";
}

// Açık tema: "Sıcak Parşömen" — bej zemin, bordo ve altın vurgu
const lightColors: ColorScheme = {
    bg: "#e6dbd0",
    surface: "#f2eae1",
    text: "#2c1a1d",
    textMuted: "#6e5659",
    border: "#d2c3b5",
    primary: "#6e1f2e",
    accent: "#b8925a",
    success: "#2a6f52",
    warning: "#9e7b47",
    danger: "#a8323e",
    shadow: "#4a121d",
    gradients: {
        background: ["#e6dbd0", "#e6dbd0"],
        surface: ["#f2eae1", "#f2eae1"],
        primary: ["#6e1f2e", "#4a121d"],
        success: ["#2a6f52", "#1f5640"],
        warning: ["#b8925a", "#9e7b47"],
        danger: ["#a8323e", "#7c2230"],
        muted: ["#c4b2a0", "#a8968a"],
        accent: ["#d4af72", "#b8925a"],
        empty: ["#f2eae1", "#e6dbd0"],
    },
    backgrounds: {
        input: "#e6dbd0",
        editInput: "#e6dbd0",
    },
    statusBarStyle: "dark-content" as const,
};

// Koyu tema: "Koyu Şarap" — şarap rengi zemin, altın vurgu
const darkColors: ColorScheme = {
    bg: "#180f12",
    surface: "#24171b",
    text: "#f2eae1",
    textMuted: "#b8a6aa",
    border: "#3d282e",
    primary: "#d4af72",
    accent: "#d4af72",
    success: "#6ee7b7",
    warning: "#d4af72",
    danger: "#e07a85",
    shadow: "#000000",
    gradients: {
        background: ["#180f12", "#180f12"],
        surface: ["#24171b", "#24171b"],
        primary: ["#6e1f2e", "#4a121d"],
        success: ["#2a6f52", "#1f5640"],
        warning: ["#b8925a", "#9e7b47"],
        danger: ["#a8323e", "#7c2230"],
        muted: ["#3d282e", "#2f1f24"],
        accent: ["#d4af72", "#b8925a"],
        empty: ["#24171b", "#3d282e"],
    },
    backgrounds: {
        input: "#180f12",
        editInput: "#180f12",
    },
    statusBarStyle: "light-content" as const,
};

interface ThemeContextType {
    isDarkMode: boolean;
    toggleDarkMode: () => void;
    colors: ColorScheme;
}

const ThemeContext = createContext<undefined | ThemeContextType>(undefined)

export const ThemeProvider = ({children}: { children: ReactNode }) => {
    const [isDarkMode, setIsDarkMode] = useState(false);

    useEffect(() => {
        // Kullanıcının seçtiği temayı yükle
        AsyncStorage.getItem("darkMode")
            .then((value) => {
                if (value) setIsDarkMode(JSON.parse(value));
            })
            .catch(() => {
                // Depolama kullanılamazsa açık tema ile devam et
            });
    }, []);

    const toggleDarkMode = async () => {
        const newMode = !isDarkMode;
        setIsDarkMode(newMode);
        try {
            await AsyncStorage.setItem("darkMode", JSON.stringify(newMode));
        } catch (error) {
            console.log("Tema kaydedilemedi", error);
        }
    };

    const colors = isDarkMode ? darkColors : lightColors;

    return (
        <ThemeContext.Provider value={{isDarkMode, toggleDarkMode, colors}}>
            {children}
        </ThemeContext.Provider>
    );
};

const useTheme = () => {
    const context = useContext(ThemeContext);
    if (context === undefined) {
        throw new Error("useTheme, ThemeProvider ile kullanılmalıdır!")
    }
    return context;
}
export default useTheme
