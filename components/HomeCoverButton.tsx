import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { BlurView } from "expo-blur";
import { useTheme } from "@/ThemeContext";

interface ButtonProps {
	title: string;
	onPress?: () => void;
}

// Map the title to corresponding icon names
const iconMap: { [key: string]: keyof typeof Ionicons.glyphMap } = {
	Expenses: "wallet-outline",
	Incomes: "cash-outline",
	Budgets: "pie-chart-outline",
	More: "ellipsis-horizontal-outline",
};

export default function HomeCoverButton(props: ButtonProps) {
	const { theme } = useTheme();
	const iconName = iconMap[props.title] || "help-circle-outline";

	return (
		<TouchableOpacity onPress={props.onPress} style={{ width: 70, gap: 10 }}>
			<BlurView
				intensity={5} // Adjust the blur intensity as needed
				tint="dark" // "light", "dark", or "default"
				style={{
					height: 70,
					width: 70,
					borderRadius: 16,
					alignItems: "center",
					justifyContent: "center",
					backgroundColor: "rgba(255, 255, 255, 0.1)", // Semi-transparent white
					borderWidth: 0.4,
					borderColor: "rgba(255, 255, 255, 0.5)",
					overflow: "hidden", // Ensures the blur effect stays within the container
				}}
			>
				<Ionicons
					name={iconName as keyof typeof Ionicons.glyphMap}
					size={30}
					color="white"
				/>
			</BlurView>
			<Text
				style={[
					theme.fonts.body,
					{ color: "#fff", textAlign: "center", textTransform: "capitalize" },
				]}
			>
				{props.title}
			</Text>
		</TouchableOpacity>
	);
}
