import React, { useState, useContext, createContext, ReactNode } from "react";
import { lightTheme, darkTheme } from "./themes";

interface ThemeContextType {
	theme: typeof lightTheme; // Assuming lightTheme and darkTheme share the same structure
	toggleTheme: () => void;
	isDark: boolean;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface ThemeProviderProps {
	children: ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
	const [isDarkTheme, setIsDarkTheme] = useState(false);

	const toggleTheme = () => {
		setIsDarkTheme((prev) => !prev);
	};

	const theme = isDarkTheme ? darkTheme : lightTheme;

	return (
		<ThemeContext.Provider value={{ theme, toggleTheme, isDark: isDarkTheme }}>
			{children}
		</ThemeContext.Provider>
	);
};

export const useTheme = (): ThemeContextType => {
	const context = useContext(ThemeContext);
	if (!context) {
		throw new Error("useTheme must be used within a ThemeProvider");
	}
	return context;
};
