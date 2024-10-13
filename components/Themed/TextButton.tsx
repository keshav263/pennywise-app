import { useTheme } from "@/ThemeContext";
import React from "react";
import { StyleProp, ViewStyle } from "react-native";
import { Button as PaperButton } from "react-native-paper";

interface ButtonProps {
	text: string;
	loading: boolean;
	onPress?: () => void;
	style?: StyleProp<ViewStyle>;
}

export default function TextButton({
	text,
	onPress,
	loading = false,
	style,
}: ButtonProps) {
	const { theme } = useTheme();
	return (
		<PaperButton
			mode="text"
			onPress={onPress}
			loading={loading}
			style={[{ borderRadius: 12 }, style]}
			contentStyle={{
				paddingVertical: 6,
			}}
		>
			{text}
		</PaperButton>
	);
}
