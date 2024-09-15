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
import { router } from "expo-router";
import { FontAwesome } from "@expo/vector-icons";

export default function Index() {
	const { theme } = useTheme();
	return (
		<SafeAreaView style={{ flex: 1, paddingHorizontal: 20, paddingTop: 20 }}>
			<View
				style={{
					flexDirection: "row",
					justifyContent: "space-between",
					alignItems: "center",
				}}
			>
				<Text style={[theme.fonts.h1Medium]}>Pennywise</Text>
				<FontAwesome
					style={{
						borderRadius: 24,
						borderWidth: 1,
						padding: 12,
						borderColor: theme.colors.lightGreyTint,
					}}
					name="moon-o"
					size={20}
					color="black"
				/>
			</View>
			<Image
				source={require("@/assets/images/index-cover.png")}
				style={{
					height: "60%",
					width: "100%",
					borderRadius: 24,
					marginVertical: 24,
					objectFit: "cover",
				}}
			/>

			<View style={styles.contentContainer}>
				<View style={{ gap: 8 }}>
					<Text style={[theme.fonts.h1Bold]}>Control</Text>
					<Text style={[theme.fonts.h1Bold]}>your finances</Text>
				</View>
				<Text style={[styles.subtitle, { color: theme.colors.greyTint }]}>
					Take control of your finances, one expense at a time
				</Text>
				<Button
					text="Get Started"
					onPress={() => {
						router.push("/sign-up");
					}}
					loading={false}
				></Button>
			</View>
		</SafeAreaView>
	);
}

const styles = StyleSheet.create({
	contentContainer: {
		marginBottom: 24,
		gap: 12,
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
