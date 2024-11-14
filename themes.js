import { DefaultTheme, MD3DarkTheme } from "react-native-paper";

export const lightTheme = {
	...DefaultTheme,
	colors: {
		...DefaultTheme.colors,
		primary: "#757AB6",
		secondary: "#C6F2A4",
		background: "#ffffff",
		lightBackground: "#f3f5f7",
		dark: "#181818",
		darkTint: "#333333",
		greyTint: "#888",
		lightGreyTint: "#d3d1d1",
	},
	fonts: {
		bigTitle: { fontFamily: "Gilroy-Bold", fontSize: 42, letterSpacing: 0.3 },
		bigTitleMedium: {
			fontFamily: "Gilroy-Medium",
			fontSize: 54,
			letterSpacing: 0.3,
		},

		h1Bold: {
			fontFamily: "Gilroy-Bold",
			fontSize: 40,
		},
		h1Medium: {
			fontFamily: "Gilroy-Medium",
			fontSize: 40,
		},
		title: { fontFamily: "Gilroy-Bold", fontSize: 28 },
		titleMedium: { fontFamily: "Gilroy-Medium", fontSize: 28 },
		titleRegular: { fontFamily: "Gilroy-Regular", fontSize: 28 },
		subtitleBold: { fontFamily: "Gilroy-Bold", fontSize: 18 },
		smallTitleMedium: { fontFamily: "Gilroy-Medium", fontSize: 26 },
		smallTitleRegular: { fontFamily: "Gilroy-Regular", fontSize: 26 },
		h4Regular: { fontFamily: "Gilroy-Regular", fontSize: 22 },
		h4Medium: { fontFamily: "Gilroy-Medium", fontSize: 22 },
		h5Regular: { fontFamily: "Gilroy-Regular", fontSize: 20 },
		h5Medium: { fontFamily: "Gilroy-Medium", fontSize: 20 },
		h6Medium: { fontFamily: "Gilroy-Medium", fontSize: 18 },
		subtitleMedium: {
			fontFamily: "Gilroy-Medium",
			fontSize: 18,
			letterSpacing: 0.2,
		},
		subtitle: {
			fontFamily: "Gilroy-Regular",
			fontSize: 18,
			letterSpacing: 0.2,
		},
		bodyMedium: {
			fontFamily: "Gilroy-Medium",
			fontSize: 16,
			letterSpacing: 0.2,
		},
		body: { fontFamily: "Gilroy-Light", fontSize: 16 },
		bodyMedium: { fontFamily: "Gilroy-Medium", fontSize: 16 },
		caption: { fontFamily: "Gilroy-Thin", fontSize: 14 },
		captionMedium: { fontFamily: "Gilroy-Medium", fontSize: 14 },
		captionRegular: { fontFamily: "Gilroy-Regular", fontSize: 14 },
		tinyRegular: { fontFamily: "Gilroy-Regular", fontSize: 12 },
		tinyMedium: { fontFamily: "Gilroy-Medium", fontSize: 12 },
	},
};

export const darkTheme = {
	...MD3DarkTheme,
	colors: {
		...MD3DarkTheme.colors,
		primary: "#757AB6",
		secondary: "#C6F2A4",
		background: "#333333",
		lightBackground: "#f3f5f7",
		dark: "#181818",
		darkTint: "#333333",
		greyTint: "#888",
		lightGreyTint: "#d3d1d1",
		// Add or override any other colors as needed
	},
	fonts: {
		bigTitle: { fontFamily: "Gilroy-Bold", fontSize: 42, letterSpacing: 0.3 },
		bigTitleMedium: {
			fontFamily: "Gilroy-Medium",
			fontSize: 54,
			letterSpacing: 0.3,
		},

		h1Bold: {
			fontFamily: "Gilroy-Bold",
			fontSize: 40,
		},
		h1Medium: {
			fontFamily: "Gilroy-Medium",
			fontSize: 40,
		},
		title: { fontFamily: "Gilroy-Bold", fontSize: 28 },
		titleMedium: { fontFamily: "Gilroy-Medium", fontSize: 28 },
		titleRegular: { fontFamily: "Gilroy-Regular", fontSize: 28 },
		subtitleBold: { fontFamily: "Gilroy-Bold", fontSize: 18 },
		smallTitleMedium: { fontFamily: "Gilroy-Medium", fontSize: 26 },
		smallTitleRegular: { fontFamily: "Gilroy-Regular", fontSize: 26 },
		h4Regular: { fontFamily: "Gilroy-Regular", fontSize: 22 },
		h4Medium: { fontFamily: "Gilroy-Medium", fontSize: 22 },
		h5Regular: { fontFamily: "Gilroy-Regular", fontSize: 20 },
		h5Medium: { fontFamily: "Gilroy-Medium", fontSize: 20 },
		h6Medium: { fontFamily: "Gilroy-Medium", fontSize: 18 },
		subtitleMedium: {
			fontFamily: "Gilroy-Medium",
			fontSize: 18,
			letterSpacing: 0.2,
		},
		subtitle: {
			fontFamily: "Gilroy-Regular",
			fontSize: 18,
			letterSpacing: 0.2,
		},
		bodyMedium: {
			fontFamily: "Gilroy-Medium",
			fontSize: 16,
			letterSpacing: 0.2,
		},
		body: { fontFamily: "Gilroy-Light", fontSize: 16 },
		bodyMedium: { fontFamily: "Gilroy-Medium", fontSize: 16 },
		caption: { fontFamily: "Gilroy-Thin", fontSize: 14 },
		captionMedium: { fontFamily: "Gilroy-Medium", fontSize: 14 },
		captionRegular: { fontFamily: "Gilroy-Regular", fontSize: 14 },
		tinyRegular: { fontFamily: "Gilroy-Regular", fontSize: 12 },
		tinyMedium: { fontFamily: "Gilroy-Medium", fontSize: 12 },
	},
};
