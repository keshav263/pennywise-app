import { View, Text } from "react-native";
import React from "react";
import { WebView } from "react-native-webview";
import { IconButton } from "react-native-paper";
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "@/ThemeContext";
export default function Terms() {
	const { theme } = useTheme();

	return (
		<SafeAreaView
			style={{
				flex: 1,
				backgroundColor: theme.colors.darkTint,
				position: "relative",
			}}
		>
			<View
				style={{
					flexDirection: "row",
					alignItems: "center",
					width: "98%",
				}}
			>
				<IconButton
					icon="arrow-left"
					size={28}
					iconColor={theme.colors.lightBackground}
					onPress={() => router.replace("/")}
				/>
				<Text style={{ color: "#fff", fontSize: 18, fontFamily: "" }}>
					Terms
				</Text>
			</View>
			<WebView
				android
				source={{ uri: "https://www.arctiqlabs.in/pennywise/terms" }}
				style={{ flex: 1, opacity: 0.99 }}
			/>
		</SafeAreaView>
	);
}
