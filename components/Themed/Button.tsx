import { useTheme } from "@/ThemeContext";
import React from "react";
import { StyleProp, ViewStyle } from "react-native";
import { Button as PaperButton } from "react-native-paper";

interface ButtonProps {
	text: string;
	loading: boolean;
	disabled?: boolean;
	onPress?: () => void;
	style?: StyleProp<ViewStyle>;
}

export default function Button({
	text,
	onPress,
	loading = false,
	style,
	disabled = false,
}: ButtonProps) {
	const { theme } = useTheme();
	return (
		<PaperButton
			buttonColor={theme.colors.primary}
			mode="contained"
			onPress={onPress}
			loading={loading}
			disabled={disabled}
			style={[{ borderRadius: 12 }, style]}
			contentStyle={{
				paddingVertical: 6,
			}}
		>
			{text}
		</PaperButton>
	);
}
