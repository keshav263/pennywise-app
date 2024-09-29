import { View, Text, TouchableOpacity } from "react-native";
import React from "react";
import { useTheme } from "@/ThemeContext";

interface ButtonProps {
	text: String;
	selectedPeriod: String;
	onPress: () => void; // Optional prop for a function to be called when the button is pressed.
}

export default function TimelineButton(props: ButtonProps) {
	const { theme } = useTheme();
	return (
		<TouchableOpacity
			style={{
				paddingHorizontal: 18,
				paddingVertical: 16,
				borderRadius: 22,
				borderWidth: 1,
				borderColor:
					props.selectedPeriod === props.text
						? theme.colors.secondary
						: theme.colors.lightGreyTint,
				backgroundColor:
					props.selectedPeriod === props.text
						? theme.colors.secondary
						: "transparent",
			}}
			onPress={props.onPress}
		>
			<Text style={[theme.fonts.subtitleMedium]}>{props.text}</Text>
		</TouchableOpacity>
	);
}
