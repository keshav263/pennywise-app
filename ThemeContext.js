// ThemeContext.js
import React, { useState, useContext, createContext } from "react";
import { lightTheme, darkTheme } from "./themes";

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
	const [isDarkTheme, setIsDarkTheme] = useState(false);

	const toggleTheme = () => {
		setIsDarkTheme(!isDarkTheme);
	};

	const theme = isDarkTheme ? darkTheme : lightTheme;

	return (
		<ThemeContext.Provider value={{ theme, toggleTheme, isDark: isDarkTheme }}>
			{children}
		</ThemeContext.Provider>
	);
};

export const useTheme = () => useContext(ThemeContext);
