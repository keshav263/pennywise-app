import { View, Text, TouchableOpacity } from "react-native";
import React from "react";
import { useTheme } from "@/ThemeContext";
import { Href, router } from "expo-router";
import { FontAwesome } from "@expo/vector-icons";
import { IconProps } from "@expo/vector-icons/build/createIconSet";

interface FeatureData {
	title: string;
	route: Href;
	icon: keyof typeof FontAwesome.glyphMap; // Adjusted to use FontAwesome icons
	iconColor: string; // New prop for icon color
}

export default function FeatureItem(props: FeatureData) {
	const { theme } = useTheme();
	return (
		<TouchableOpacity
			onPress={() => {
				router.push(props.route);
			}}
			style={{
				padding: 14,
				backgroundColor: theme.colors.background,
				width: "48%",
				borderRadius: 12,
				alignItems: "center",
				flexDirection: "row",
				gap: 12,
			}}
		>
			<FontAwesome
				name={props.icon}
				size={24}
				style={{ width: 25 }}
				color={props.iconColor}
			/>
			<Text style={[theme.fonts.bodyMedium]}>{props.title}</Text>
		</TouchableOpacity>
	);
}
