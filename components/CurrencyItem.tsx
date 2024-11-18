import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import React from "react";
import { useTheme } from "@/ThemeContext";

interface data {
	code: string;
	name: string;
	symbol: string;
	flag: string;
	handleCurrencyChange: (code: string) => void;
	selectedCurrency: string;
}

export default function CurrencyItem(props: data) {
	const { theme } = useTheme();
	return (
		<TouchableOpacity
			style={[styles.currencyItem]}
			onPress={() => props.handleCurrencyChange(props.code)}
		>
			<View
				style={{
					flexDirection: "row",
					alignItems: "center",
					gap: 8,
					justifyContent: "space-between",
				}}
			>
				<View style={{ flexDirection: "row", alignContent: "center", gap: 8 }}>
					<Text style={{ fontSize: 28 }}>{props.flag}</Text>
					<View style={{ gap: 4 }}>
						<Text style={[theme.fonts.bodyMedium]}>
							{props.code} ({props.symbol})
						</Text>
						<Text style={[theme.fonts.captionRegular]}>{props.name}</Text>
					</View>
				</View>
				<View style={styles.radioButtonOuter}>
					{props.code === props.selectedCurrency ? (
						<View style={styles.radioButtonInner} />
					) : null}
				</View>
			</View>
		</TouchableOpacity>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		paddingHorizontal: 16,
	},
	selectedCurrency: {
		fontSize: 16,
		fontWeight: "bold",
		marginVertical: 12,
	},
	listContainer: {
		paddingVertical: 16,
	},
	currencyItem: {
		padding: 12,
		borderRadius: 8,
		backgroundColor: "#f8f9fa",
		marginBottom: 8,
	},
	selectedItem: {
		backgroundColor: "#e0f7fa",
	},
	currencyText: {
		fontSize: 16,
	},
	radioButtonOuter: {
		height: 24,
		width: 24,
		borderRadius: 12,
		borderWidth: 2,
		borderColor: "#757AB6", // Adjust color as needed
		justifyContent: "center",
		alignItems: "center",
		marginRight: 12,
	},
	radioButtonInner: {
		height: 12,
		width: 12,
		borderRadius: 6,
		backgroundColor: "#757AB6", // Adjust color as needed
	},
});
