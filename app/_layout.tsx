import FontAwesome from "@expo/vector-icons/FontAwesome";
import { PaperProvider } from "react-native-paper";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect, useState } from "react";
import "react-native-reanimated";
import { ThemeProvider, useTheme } from "@/ThemeContext";
import { View } from "react-native";
export { ErrorBoundary } from "expo-router";
import { AppDispatch, store } from "./store";
import { Provider } from "react-redux";
import { BottomSheetModalProvider } from "@gorhom/bottom-sheet";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { RootSiblingParent } from "react-native-root-siblings";
import {
	setConsentStatus as setCs,
	setLoadingStatus,
} from "./reducers/useConsentSlice";

import MobileAds, {
	AdsConsent,
	AdsConsentDebugGeography,
	AdsConsentStatus,
	MaxAdContentRating,
} from "react-native-google-mobile-ads";
import {
	getTrackingPermissionsAsync,
	PermissionStatus,
	requestTrackingPermissionsAsync,
} from "expo-tracking-transparency";

export const unstable_settings = {
	initialRouteName: "(tabs)",
};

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

	const [consentStatus, setConsentStatus] = useState<AdsConsentStatus>(
		AdsConsentStatus.UNKNOWN
	);
	const [canRequestAds, setCanRequestAds] = useState(false);
	const [isLoading, setIsLoading] = useState(true);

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
		const initAdsConsent = async () => {
			try {
				// await AdsConsent.requestInfoUpdate({
				// 	debugGeography: AdsConsentDebugGeography.EEA,
				// 	testDeviceIdentifiers: ["db4c0a62dd39cb23"],
				// });
				// console.log(await AdsConsent.getGdprApplies());

				const consentInfo = await AdsConsent.getConsentInfo();
				console.log(JSON.stringify(consentInfo, null, 2));
				setConsentStatus(consentInfo.status);

				if (consentInfo.status === AdsConsentStatus.REQUIRED) {
					const result = await AdsConsent.gatherConsent();
					console.log(result);
					setCanRequestAds(result.canRequestAds);
				} else if (consentInfo.status === AdsConsentStatus.OBTAINED) {
					const result = await AdsConsent.gatherConsent();
					console.log(result);
					setCanRequestAds(result.canRequestAds);
				}

				if (canRequestAds) {
					await MobileAds().initialize();
				}
			} catch (error) {
				console.error("Error initializing Ads Consent:", error);
			} finally {
				setIsLoading(false);
			}
		};

		const handleATT = async () => {
			const { status } = await getTrackingPermissionsAsync();
			if (status !== PermissionStatus.GRANTED) {
				await requestTrackingPermissionsAsync();
			}
		};

		initAdsConsent();
		handleATT();
	}, [canRequestAds]);

	useEffect(() => {
		const initializeAdMob = async () => {
			try {
				const { status } = await getTrackingPermissionsAsync();
				if (status === PermissionStatus.UNDETERMINED) {
					await requestTrackingPermissionsAsync();
				}

				if (!canRequestAds) {
					MobileAds()
						.setRequestConfiguration({
							tagForUnderAgeOfConsent: false,
							maxAdContentRating: MaxAdContentRating.G,
						})
						.then(() => {
							MobileAds().initialize();
						});
				} else {
					const adapterStatuses = await MobileAds().initialize();
					console.log("AdMob initialized:", adapterStatuses);
				}
			} catch (error) {
				console.error("Error initializing AdMob:", error);
			}
		};

		initializeAdMob();
	}, [canRequestAds]);

	if (!loaded) {
		return null;
	}

	return <RootLayoutNav />;
}

function RootLayoutNav() {
	return (
		<Provider store={store}>
			{/* Ensure Provider wraps the entire app */}
			<ThemeProvider>
				<ThemedApp />
			</ThemeProvider>
		</Provider>
	);
}

function ThemedApp() {
	const theme = useTheme();

	return (
		<RootSiblingParent>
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
		</RootSiblingParent>
	);
}
