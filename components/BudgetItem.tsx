import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React, { useMemo } from "react";
import { useTheme } from "@/ThemeContext";
import { BudgetData } from "@/app/reducers/useBudgetSlice";
import { formatBalance, formatDateToMonthYear } from "@/app/services/utils";
import { router } from "expo-router";
import { useSelector } from "react-redux";
import { RootState } from "@/app/store";

interface Props {
	item: BudgetData;
}

export default function BudgetItem(props: Props) {
	const { theme } = useTheme();

	const { expenses } = useSelector((state: RootState) => state.expense);

	const { totalSpent, percentageUsed } = useMemo(() => {
		// Filter expenses for the budget's month
		const expensesForMonth = expenses.filter((expense) => {
			const expenseDate = new Date(expense.date);
			const budgetMonth = props.item.month.split("-");
			return (
				expenseDate.getFullYear() === parseInt(budgetMonth[0]) &&
				expenseDate.getMonth() + 1 === parseInt(budgetMonth[1]) // Months are 0-indexed
			);
		});

		// Get the category IDs from the budget's category limits
		const categoryIds = Object.keys(props.item.categoryLimits).map(Number);

		// Filter expenses that match the budget's categories
		const filteredExpenses = expensesForMonth.filter(
			(expense) => categoryIds.includes(parseInt(expense.category.id)) // Match category IDs
		);

		// Calculate the total spent for the budget
		const totalSpent = filteredExpenses.reduce(
			(acc, expense) => acc + parseFloat(expense.amount),
			0
		);

		// Calculate the percentage of the budget used
		const totalLimit = parseFloat(props.item.totalLimit);
		const percentageUsed = totalLimit > 0 ? (totalSpent / totalLimit) * 100 : 0;

		return { totalSpent, percentageUsed };
	}, [props.item, expenses]);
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
