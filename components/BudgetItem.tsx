import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React, { useMemo } from "react";
import { useTheme } from "@/ThemeContext";
import { BudgetData } from "@/app/reducers/useBudgetSlice";
import {
	calculateBudgetUsage,
	formatBalance,
	formatDateToMonthYear,
} from "@/app/services/utils";
import { router } from "expo-router";
import { useSelector } from "react-redux";
import { RootState } from "@/app/store";
import { useMonthlyBudget } from "@/hooks/useMonthlyBudget";

interface Props {
	item: BudgetData;
}

export default function BudgetItem(props: Props) {
	const { theme } = useTheme();

	const { expenses } = useSelector((state: RootState) => state.expense);

	const { totalSpent, percentageUsed } = useMonthlyBudget(props.item);

	return (
		<TouchableOpacity
			onPress={() => router.push(`/budgets/${props.item.id}/view-budget`)}
			style={[styles.container, { backgroundColor: theme.colors.background }]}
		>
			<View style={styles.infoContainer}>
				<View style={styles.textGroup}>
					<Text style={[theme.fonts.h5Medium]}>
						{formatDateToMonthYear(props.item.month)}
					</Text>
					<Text style={[theme.fonts.captionRegular]}>
						Budget: {formatBalance(parseInt(props.item.totalLimit))}
					</Text>
				</View>
				<View style={styles.textGroup}>
					<Text style={[theme.fonts.h5Medium]}>
						{formatBalance(totalSpent)}{" "}
						{/* Display the calculated total spent */}
					</Text>
					<Text style={[theme.fonts.captionRegular, { textAlign: "right" }]}>
						Spent
					</Text>
				</View>
			</View>
			<View style={styles.percentageContainer}>
				<Text style={[theme.fonts.tinyRegular, { textAlign: "right" }]}>
					{percentageUsed.toFixed(2)}%
				</Text>
				<View style={styles.progressBarBackground}>
					<View
						style={[
							styles.progressBarFill,
							{
								width: `${percentageUsed}%`,
								backgroundColor: theme.colors.primary,
							},
						]}
					/>
				</View>
			</View>
		</TouchableOpacity>
	);
}

const styles = StyleSheet.create({
	container: {
		padding: 16,
		borderRadius: 10,
	},
	infoContainer: {
		gap: 20,
		flexDirection: "row",
		justifyContent: "space-between",
	},
	textGroup: {
		gap: 6,
	},
	percentageContainer: {
		marginTop: 16,
		gap: 4,
	},
	progressBarBackground: {
		width: "100%",
		height: 8,
		backgroundColor: "#e0e0e0",
		borderRadius: 4,
		overflow: "hidden",
	},
	progressBarFill: {
		height: "100%",
		borderRadius: 4,
	},
});
