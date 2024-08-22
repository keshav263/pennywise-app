import { View, Text } from "react-native";
import React from "react";
import { AntDesign } from "@expo/vector-icons";
import { router } from "expo-router";
import { useTheme } from "@/ThemeContext";

interface data {
	route: string | null;
	text: string;
}

export default function Header(props: data) {
	const { theme } = useTheme();

	return (
		<View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
			<AntDesign
				onPress={() => props.route || router.back()}
				name="arrowleft"
				size={24}
				color="black"
			/>
			<Text style={[theme.fonts.subtitleMedium, { color: theme.colors.dark }]}>
				{props.text}
			</Text>
		</View>
	);
}
