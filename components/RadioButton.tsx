import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useTheme } from "@/ThemeContext";

interface CustomRadioButtonProps {
	selected: boolean;
	onPress: () => void;
	label: string;
}

export default function RadioButton({
	selected,
	onPress,
	label,
}: CustomRadioButtonProps) {
	const { theme } = useTheme();

	// console.log({ label });

	return (
		<TouchableOpacity
			onPress={onPress}
			style={[
				styles.container,
				{ backgroundColor: theme.colors.lightBackground, borderRadius: 8 },
			]}
		>
			<View style={styles.radioButtonOuter}>
				{selected ? <View style={styles.radioButtonInner} /> : null}
			</View>
			<Text style={[styles.label, theme.fonts.body]}>{label}</Text>
		</TouchableOpacity>
	);
}

const styles = StyleSheet.create({
	container: {
		flexDirection: "row",
		alignItems: "center",
		marginBottom: 12,
		padding: 12,
		borderRadius: 10,
	},
	radioButtonOuter: {
		height: 24,
		width: 24,
		borderRadius: 12,
		borderWidth: 2,
		borderColor: "#007aff", // Adjust color as needed
		justifyContent: "center",
		alignItems: "center",
		marginRight: 12,
	},
	radioButtonInner: {
		height: 12,
		width: 12,
		borderRadius: 6,
		backgroundColor: "#007aff", // Adjust color as needed
	},
	label: {
		fontSize: 16,
		color: "#000",
	},
});
