import FontAwesome from "@expo/vector-icons/FontAwesome";
import { PaperProvider } from "react-native-paper";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import "react-native-reanimated";
import { ThemeProvider, useTheme } from "@/ThemeContext";
import { View } from "react-native";
export { ErrorBoundary } from "expo-router";
import { store } from "./store";
import { Provider } from "react-redux";
import { BottomSheetModalProvider } from "@gorhom/bottom-sheet";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { RootSiblingParent } from "react-native-root-siblings";
import MobileAds from "react-native-google-mobile-ads";
import {
	getTrackingPermissionsAsync,
	PermissionStatus,
	requestTrackingPermissionsAsync,
} from "expo-tracking-transparency";

export const unstable_settings = {
	// Ensure that reloading on `/modal` keeps a back button present.
	initialRouteName: "(tabs)",
};

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
	const [loaded, error] = useFonts({
		"Gilroy-Thin": require("../assets/fonts/Gilroy-Thin.ttf"),
		"Gilroy-UltraLight": require("../assets/fonts/Gilroy-UltraLight.ttf"),
		"Gilroy-Light": require("../assets/fonts/Gilroy-Light.ttf"),
		"Gilroy-Regular": require("../assets/fonts/Gilroy-Regular.ttf"),
		"Gilroy-Medium": require("../assets/fonts/Gilroy-Medium.ttf"),
		"Gilroy-Bold": require("../assets/fonts/Gilroy-Bold.ttf"),
		"Gilroy-ExtraBold": require("../assets/fonts/Gilroy-ExtraBold.ttf"),
		...FontAwesome.font,
	});

	// Expo Router uses Error Boundaries to catch errors in the navigation tree.
	useEffect(() => {
		if (error) throw error;
	}, [error]);

	useEffect(() => {
		if (loaded) {
			SplashScreen.hideAsync();
		}
	}, [loaded]);

	useEffect(() => {
		const initializeAdMob = async () => {
			try {
				// Get tracking permissions
				const { status } = await getTrackingPermissionsAsync();
				if (status === PermissionStatus.UNDETERMINED) {
					await requestTrackingPermissionsAsync();
				}

				// Initialize AdMob
				const adapterStatuses = await MobileAds().initialize();
				console.log("AdMob initialized:", adapterStatuses);
			} catch (error) {
				console.error("Error initializing AdMob:", error);
			}
		};

		initializeAdMob();
	}, []);

	if (!loaded) {
		return null;
	}

	return <RootLayoutNav />;
}

function RootLayoutNav() {
	return (
		<ThemeProvider>
			<ThemedApp />
		</ThemeProvider>
	);
}

function ThemedApp() {
	const theme = useTheme();

	return (
		<RootSiblingParent>
			<Provider store={store}>
				<PaperProvider theme={theme}>
					<GestureHandlerRootView style={{ flex: 1 }}>
						<BottomSheetModalProvider>
							<View style={{ flex: 1, backgroundColor: "#757AB6" }}>
								<Stack
									screenOptions={{
										headerShown: false,
									}}
								></Stack>
							</View>
						</BottomSheetModalProvider>
					</GestureHandlerRootView>
				</PaperProvider>
			</Provider>
		</RootSiblingParent>
	);
}
