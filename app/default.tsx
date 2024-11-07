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
import { Href, router } from "expo-router";
import { FontAwesome } from "@expo/vector-icons";

export default function Index() {
	const { theme } = useTheme();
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
	buttonContainer: {
		flexDirection: "row",
		height: 50,
		borderRadius: 12,
		overflow: "hidden",
	},
	button: {
		width: "100%",
		alignItems: "center",
		justifyContent: "center",
	},
});
