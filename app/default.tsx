import {
	View,
	Text,
	Image,
	TouchableOpacity,
	ImageBackground,
	StyleSheet,
} from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "@/ThemeContext";
import Button from "@/components/Themed/Button";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";

export default function Index() {
	const { theme } = useTheme();
	return (
		// <SafeAreaView style={{ flex: 1 }}>
		<ImageBackground
			source={require("@/assets/images/index-cover.jpg")}
			style={{ flex: 1 }}
			resizeMode="cover"
		>
			<LinearGradient
				colors={["transparent", "#000"]}
				style={StyleSheet.absoluteFillObject}
			/>
			<Text
				style={[
					theme.fonts.title,
					{
						textAlign: "center",
						color: theme.colors.background,
						marginTop: 64,
					},
				]}
			>
				PennyWise
			</Text>
			<View style={styles.contentContainer}>
				<View style={styles.textContainer}>
					<Text style={[theme.fonts.title, styles.text]}>Financially free</Text>
					<Text style={[theme.fonts.title, styles.text]}>
						at your fingertips
					</Text>
				</View>
				<Text
					style={[
						theme.fonts.subtitle,
						styles.subtitle,
						{ color: theme.colors.greyTint },
					]}
				>
					Introducing cutting-edge banking app that offers easy access to
					financial management
				</Text>
				<View
					style={[
						styles.buttonContainer,
						{ backgroundColor: theme.colors.dark },
					]}
				>
					<TouchableOpacity
						style={[
							styles.button,
							{ backgroundColor: theme.colors.primary, borderRadius: 12 },
						]}
						onPress={() => {
							router.push("/sign-up");
						}}
					>
						<Text
							style={[theme.fonts.regular, { color: theme.colors.background }]}
						>
							Register
						</Text>
					</TouchableOpacity>
					<TouchableOpacity
						style={styles.button}
						onPress={() => {
							router.push("/sign-in");
						}}
					>
						<Text
							style={[theme.fonts.regular, { color: theme.colors.background }]}
						>
							Sign in
						</Text>
					</TouchableOpacity>
				</View>
			</View>
		</ImageBackground>
		// </SafeAreaView>
	);
}

const styles = StyleSheet.create({
	contentContainer: {
		flex: 1,
		justifyContent: "flex-end",
		padding: 16,
		marginBottom: 24,
	},
	textContainer: {
		marginBottom: 24,
	},
	text: {
		color: "#fff", // White text for better contrast
	},
	subtitle: {
		marginBottom: 24,
		color: "#ccc", // Lighter grey tint
	},
	buttonContainer: {
		flexDirection: "row",
		height: 50,
		borderRadius: 12,
		overflow: "hidden",
	},
	button: {
		width: "50%",
		height: "100%",
		alignItems: "center",
		justifyContent: "center",
	},
});
