import {
	View,
	Text,
	ImageBackground,
	StyleSheet,
	BackHandler,
	Alert,
} from "react-native";
import React, { useEffect } from "react";
import { useTheme } from "@/ThemeContext";
import Button from "@/components/Themed/Button";
import { router } from "expo-router";
import * as Notifications from "expo-notifications";
import * as Device from "expo-device";
import AsyncStorage from "@react-native-async-storage/async-storage";

Notifications.setNotificationHandler({
	handleNotification: async () => ({
		shouldShowAlert: true,
		shouldPlaySound: false,
		shouldSetBadge: false,
	}),
});

export default function Index() {
	const { theme } = useTheme();

	useEffect(() => {
		const scheduleNotificationOnce = async () => {
			const isScheduled = await AsyncStorage.getItem("notificationScheduled");

			if (isScheduled !== "true" && Device.isDevice) {
				const { status } = await Notifications.requestPermissionsAsync();
				if (status === "granted") {
					await Notifications.scheduleNotificationAsync({
						content: {
							title: "Daily Reminder",
							body: "Have you added your expenses today?",
						},
						trigger: { hour: 19, minute: 0, repeats: true }, // Daily notification
					});

					await AsyncStorage.setItem("notificationScheduled", "true");
				} else {
					alert("Failed to get notification permissions!");
				}
			}
		};

		// Handle back button press to prompt exit confirmation
		const backHandler = BackHandler.addEventListener(
			"hardwareBackPress",
			() => {
				Alert.alert(
					"Exit App",
					"Are you sure you want to exit the app?",
					[
						{
							text: "No",
							style: "cancel",
						},
						{
							text: "Yes",
							onPress: () => BackHandler.exitApp(),
						},
					],
					{ cancelable: true }
				);
				return true; // Prevent default back action
			}
		);

		scheduleNotificationOnce();

		return () => backHandler.remove();
	}, []);

	return (
		<ImageBackground
			source={require("@/assets/images/index-cover.png")}
			style={{ flex: 1 }}
		>
			<View style={styles.contentContainer}>
				<View style={{ marginBottom: 80, gap: 8 }}>
					<Text
						style={[
							theme.fonts.h1Bold,
							{ color: theme.colors.background, textAlign: "center" },
						]}
					>
						Pennywise
					</Text>

					<Text
						style={[styles.subtitle, { color: "#ebdeff", textAlign: "center" }]}
					>
						Power up your pennies!
					</Text>
				</View>

				<Button
					style={{ backgroundColor: "#000" }}
					text="Get Started"
					onPress={() => {
						router.push("/sign-up");
					}}
					loading={false}
				></Button>
			</View>
		</ImageBackground>
	);
}

const styles = StyleSheet.create({
	contentContainer: {
		position: "absolute",
		bottom: 20,
		marginBottom: 24,
		gap: 12,
		textAlign: "center",
		width: "100%",
		paddingHorizontal: 16,
	},
	subtitle: {
		color: "#ccc",
		fontSize: 16,
	},
});
