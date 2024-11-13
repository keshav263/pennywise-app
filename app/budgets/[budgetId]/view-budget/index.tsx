import {
	Alert,
	FlatList,
	Platform,
	StyleSheet,
	Text,
	TouchableOpacity,
	View,
} from "react-native";
import React, { useEffect, useMemo, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "@/ThemeContext";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/app/store";
import {
	formatBalance,
	formatDateToMonthYear,
	getLighterColor,
} from "@/app/services/utils";
import Header from "@/components/Header";
import PieChart from "react-native-pie-chart";
import { BudgetData, CategoryLimits } from "@/app/reducers/useBudgetSlice";
import { router, useLocalSearchParams } from "expo-router";
import { AntDesign, FontAwesome } from "@expo/vector-icons";
import { CategoryData } from "@/app/reducers/useCategorySlice";
import { FAB } from "react-native-paper";

export default function Index() {
	const { budgetId } = useLocalSearchParams();
	const { theme } = useTheme();

	// Selectors
	const categories = useSelector(
		(state: RootState) => state.category.categories
	);
	const expenses = useSelector((state: RootState) => state.expense.expenses);
	const budgets = useSelector((state: RootState) => state.budget.budgets);

	// Initialize budget data state
	const [budgetData, setBudgetData] = useState<BudgetData>({
		id: "0",
		month: new Date().toISOString().slice(0, 7),
		totalLimit: "0",
		categoryLimits: categories.reduce((acc, cat) => {
			acc[parseInt(cat.id)] = 0;
			return acc;
		}, {} as CategoryLimits),
	});

	// Memoized calculation of total spent and percentage used
	const { totalSpent, percentageUsed } = useMemo(() => {
		const expensesForMonth = expenses.filter((expense) => {
			const expenseDate = new Date(expense.date);
			const [year, month] = budgetData.month.split("-");
			return (
				expenseDate.getFullYear() === parseInt(year) &&
				expenseDate.getMonth() + 1 === parseInt(month) // Months are 0-indexed
			);
		});

		// Filter expenses by category limits
		const categoryIds = Object.keys(budgetData.categoryLimits).map(Number);
		const filteredExpenses = expensesForMonth.filter((expense) =>
			categoryIds.includes(parseInt(expense.category.id))
		);

		const totalSpent = filteredExpenses.reduce(
			(acc, expense) => acc + parseFloat(expense.amount),
			0
		);
		const totalLimit = parseFloat(budgetData.totalLimit);
		const percentageUsed = totalLimit > 0 ? (totalSpent / totalLimit) * 100 : 0;

		return { totalSpent, percentageUsed };
	}, [budgetData, expenses]);

	// Fetch budget data when budgetId changes
	useEffect(() => {
		if (budgetId !== "add") {
			const budget = budgets.find((b) => b.id.toString() === budgetId);
			if (budget) {
				setBudgetData({
					id: budget.id.toString(),
					categoryLimits: budget.categoryLimits,
					month: budget.month,
					totalLimit: budget.totalLimit.toString(),
				});
			}
		}
	}, [budgetId, budgets]);

	const series = useMemo(() => {
		const spent = Math.max(totalSpent, 0); // Ensure spent is not negative
		const limit = Math.max(parseFloat(budgetData.totalLimit), 0); // Ensure limit is not negative

		if (spent + limit === 0) {
			return [1]; // Provide a default value to avoid error (you can customize this)
		}
		return spent >= limit
			? [limit] // Filled completely if totalSpent is equal to or greater than Number(budgetData.totalLimit)
			: [spent, limit - spent]; // Otherwise show spent and remaining
	}, [totalSpent, budgetData.totalLimit]);

	const sliceColor =
		totalSpent >= Number(budgetData.totalLimit)
			? ["#ff6c00"] // Color for spent when budget is exhausted
			: ["#ff6c00", "#e0e0e0"]; // Two colors for spent and remaining

	// console.log({ series });

	return (
		<SafeAreaView style={{ paddingHorizontal: 16, flex: 1 }}>
			<FlatList
				showsVerticalScrollIndicator={false}
				data={Object.entries(budgetData.categoryLimits)}
				ListHeaderComponent={
					<>
						<Header route={"/budgets"} text="Budget Analysis" />
						<View style={styles.infoContainer}>
							<View style={{ gap: 20 }}>
								<View style={styles.textGroup}>
									<Text style={[theme.fonts.h5Medium]}>
										{formatDateToMonthYear(budgetData.month)}
									</Text>
									<Text style={[theme.fonts.captionRegular]}>
										Budget: {formatBalance(Number(budgetData.totalLimit))}
									</Text>
								</View>
								<View
									style={{
										flexDirection: "row",
										justifyContent: "space-between",
										alignItems: "center",
									}}
								>
									<View style={{ gap: 20 }}>
										<View style={styles.textGroup}>
											<Text
												style={[
													theme.fonts.captionRegular,
													{ textAlign: "left" },
												]}
											>
												Total Spent
											</Text>
											<Text
												style={[theme.fonts.bodyMedium, { textAlign: "left" }]}
											>
												{formatBalance(totalSpent)}
											</Text>
										</View>
										<View style={styles.textGroup}>
											<Text
												style={[
													theme.fonts.captionRegular,
													{ textAlign: "left" },
												]}
											>
												Budget Saved
											</Text>
											<Text
												style={[theme.fonts.bodyMedium, { textAlign: "left" }]}
											>
												{formatBalance(
													Number(budgetData.totalLimit) - totalSpent
												)}
											</Text>
										</View>
									</View>
									<View style={styles.chartContainer}>
										{/* <PieChart
								widthAndHeight={100}
								series={series}
								sliceColor={sliceColor}
								coverRadius={0.7}
							/> */}
									</View>
								</View>
							</View>
						</View>
						<View>
							<View
								style={{
									flexDirection: "row",
									justifyContent: "space-between",
									alignItems: "flex-end",
									marginBottom: 10,
								}}
							>
								<Text style={[theme.fonts.h5Medium, {}]}>
									Included categories
								</Text>
								<Text style={[theme.fonts.captionMedium, {}]}>
									{Object.keys(budgetData.categoryLimits).length} categories
								</Text>
							</View>
						</View>
					</>
				}
				contentContainerStyle={{
					paddingBottom: Platform.OS === "android" ? 20 : 0,
				}}
				renderItem={({ item }) => {
					// console.log({ item });
					const category: CategoryData = categories.find(
						(cat) => cat.id.toString() === item[0]
					);

					return (
						<TouchableOpacity
							style={{
								flexDirection: "row",
								alignItems: "center",
								justifyContent: "space-between",
								paddingVertical: 12,

								width: "100%", // Ensure it takes full width
								zIndex: -1,

								backgroundColor: "#fff",
								padding: 18,
								borderRadius: 12,
								marginVertical: 4,
							}}
						>
							<View style={{ flexDirection: "row", alignItems: "center" }}>
								<View
									style={{
										backgroundColor: getLighterColor(category.color, 60),
										justifyContent: "center",
										alignItems: "center",
										borderRadius: 40,
										height: 40,
										width: 40,
									}}
								>
									<AntDesign
										name={category.icon}
										size={24}
										color={category.color}
									/>
								</View>

								<Text style={[theme.fonts.body, { marginLeft: 8 }]}>
									{category.name}
								</Text>
							</View>
						</TouchableOpacity>
					);
				}}
			/>

			<FAB
				icon="pencil"
				style={[styles.fab, { backgroundColor: theme.colors.primary }]}
				onPress={() => router.replace(`/budgets/${budgetId}`)}
				color="#fff"
			/>
		</SafeAreaView>
	);
}

const styles = StyleSheet.create({
	infoContainer: {
		gap: 20,
		justifyContent: "space-between",
		backgroundColor: "#fff",
		padding: 18,
		marginVertical: 16,
		borderRadius: 12,
	},
	textGroup: {
		gap: 6,
	},
	chartContainer: {
		alignItems: "center",
		justifyContent: "center",
	},
	fab: {
		position: "absolute",
		margin: 16,
		right: 0,
		bottom: 20,
		borderRadius: 40,
	},
});
