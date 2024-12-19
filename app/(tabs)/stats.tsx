import {
	View,
	Text,
	TouchableOpacity,
	FlatList,
	Dimensions,
} from "react-native";
import React, { useState, useMemo } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "@/ThemeContext";
import { Entypo } from "@expo/vector-icons";
import TimelineButton from "@/components/TimelineButton";
import { Divider } from "react-native-paper";
import { useSelector } from "react-redux";
import { RootState } from "../store"; // Utility function for filtering
import { formatBalance, getTransactionsForPeriod } from "../services/utils";
import dayjs from "dayjs";
import ExpenseItem from "@/components/ExpenseItem";
import SendVerifyEmail from "@/components/screens/SendVerifyEmail";
import { CategorizedTransaction } from "../reducers/useCategorySlice";
import CategorisedTransactionItem from "@/components/CategorisedTransactionItem";
import { TransactionData } from "../reducers/useExpenseSlice";
import StatsListAd from "@/components/advertisements/StatsListAd";

export default function Stats() {
	const { theme } = useTheme();
	const { expenses } = useSelector((state: RootState) => state.expense);
	const { incomes } = useSelector((state: RootState) => state.income);
	const { categories } = useSelector((state: RootState) => state.category);
	const { emailVerified } = useSelector((state: RootState) => state.auth);

	const [selectedPeriod, setSelectedPeriod] = useState("Month");
	const [currentDate, setCurrentDate] = useState(dayjs()); // Initialize with current date

	// Use memoization to calculate the transactions and balance only when necessary
	const {
		totalIncome,
		totalExpenses,
		balance,
		filteredIncomes,
		filteredExpenses,
	} = useMemo(
		() =>
			getTransactionsForPeriod(incomes, expenses, selectedPeriod, currentDate),
		[incomes, expenses, selectedPeriod, currentDate]
	);

	const handlePrev = () => {
		if (selectedPeriod === "Day") {
			setCurrentDate(currentDate.subtract(1, "day"));
		} else if (selectedPeriod === "Week") {
			setCurrentDate(currentDate.subtract(1, "week"));
		} else if (selectedPeriod === "Month") {
			setCurrentDate(currentDate.subtract(1, "month"));
		} else if (selectedPeriod === "Year") {
			setCurrentDate(currentDate.subtract(1, "year"));
		}
	};

	const handleNext = () => {
		// Only allow incrementing if the current date is before today
		if (selectedPeriod === "Day" && !currentDate.isSame(dayjs(), "day")) {
			setCurrentDate(currentDate.add(1, "day"));
		} else if (
			selectedPeriod === "Week" &&
			!currentDate.isSame(dayjs(), "week")
		) {
			setCurrentDate(currentDate.add(1, "week"));
		} else if (
			selectedPeriod === "Month" &&
			!currentDate.isSame(dayjs(), "month")
		) {
			setCurrentDate(currentDate.add(1, "month"));
		} else if (
			selectedPeriod === "Year" &&
			!currentDate.isSame(dayjs(), "year")
		) {
			setCurrentDate(currentDate.add(1, "year"));
		}
	};

	const formatSelectedPeriod = () => {
		switch (selectedPeriod) {
			case "Day":
				return currentDate.format("DD MMM YYYY");
			case "Week":
				const startOfWeek = currentDate.startOf("week");
				const endOfWeek = currentDate.endOf("week");
				return `${startOfWeek.format("DD MMM")} - ${endOfWeek.format(
					"DD MMM YYYY"
				)}`;
			case "Month":
				return currentDate.format("MMM YYYY");
			case "Year":
				return currentDate.format("YYYY");
			default:
				return "";
		}
	};

	const disableNext =
		(selectedPeriod === "Day" && currentDate.isSame(dayjs(), "day")) ||
		(selectedPeriod === "Week" && currentDate.isSame(dayjs(), "week")) ||
		(selectedPeriod === "Month" && currentDate.isSame(dayjs(), "month")) ||
		(selectedPeriod === "Year" && currentDate.isSame(dayjs(), "year"));

	// Group the transactions by category and calculate the sum of each category's amount
	const categorizedTransactions = useMemo(() => {
		const acc: { [key: string]: CategorizedTransaction } = {}; // Initialize accumulator

		// Process incomes first
		filteredIncomes.forEach((income) => {
			const category = categories.find((cat) => cat.id === income.category.id);

			if (category) {
				if (!acc[category.id]) {
					acc[category.id] = {
						category,
						transactions: [],
						totalAmount: 0, // Initialize sum for this category
					};
				}
				acc[category.id].transactions.push(income);
				acc[category.id].totalAmount += parseFloat(income.amount); // Add income amount
			}
		});

		// Process expenses next
		filteredExpenses.forEach((expense) => {
			const category = categories.find((cat) => cat.id === expense.category.id);

			if (category) {
				if (!acc[category.id]) {
					acc[category.id] = {
						category,
						transactions: [],
						totalAmount: 0, // Initialize sum for this category
					};
				}
				acc[category.id].transactions.push(expense);
				acc[category.id].totalAmount -= parseFloat(expense.amount); // Subtract expense amount
			}
		});

		return acc;
	}, [filteredIncomes, filteredExpenses, categories]);

	// Insert StatsListAdd after every third item
	const dataWithStatsListAdd = useMemo(() => {
		const result: any = [];
		Object.values(categorizedTransactions).forEach((item, index) => {
			result.push(item); // Push the categorized transaction item
			if ((index + 1) % 3 === 0) {
				result.push(<StatsListAd key={`stats-add-${index}`} />); // Add StatsListAdd after every 3rd item
			}
		});
		return result;
	}, [categorizedTransactions]);

	if (!emailVerified) {
		return <SendVerifyEmail />;
	}

	const renderHeader = () => (
		<>
			<View
				style={{
					flexDirection: "row",
					alignItems: "center",
					justifyContent: "space-between",
				}}
			>
				<Text style={[theme.fonts.h4Medium]}>Analysis</Text>
			</View>

			<View
				style={{
					backgroundColor: theme.colors.darkTint,
					borderRadius: 40,
					marginTop: 20,
					padding: 30,
					gap: 16,
				}}
			>
				<View
					style={{
						flexDirection: "row",
						justifyContent: "space-between",
						alignItems: "center",
					}}
				>
					<Text style={[theme.fonts.bodyMedium, { color: "#fff" }]}>
						Net Saved
					</Text>
					<Text style={[theme.fonts.bodyMedium, { color: "#fff" }]}>
						{formatBalance(balance)}
					</Text>
				</View>
				<Divider />
				<View
					style={{
						flexDirection: "row",
						justifyContent: "space-between",
						alignItems: "center",
					}}
				>
					<Text style={[theme.fonts.bodyMedium, { color: "#fff" }]}>
						+ {formatBalance(totalIncome)}
					</Text>
					<Text style={[theme.fonts.bodyMedium, { color: "#fff" }]}>
						- {formatBalance(totalExpenses)}
					</Text>
				</View>
			</View>

			<View
				style={{
					flexDirection: "row",
					alignItems: "center",
					justifyContent: "space-between",
					marginTop: 20,
				}}
			>
				<TimelineButton
					selectedPeriod={selectedPeriod}
					text={"Day"}
					onPress={() => setSelectedPeriod("Day")}
				/>
				<TimelineButton
					selectedPeriod={selectedPeriod}
					text={"Week"}
					onPress={() => setSelectedPeriod("Week")}
				/>
				<TimelineButton
					selectedPeriod={selectedPeriod}
					text={"Month"}
					onPress={() => setSelectedPeriod("Month")}
				/>
				<TimelineButton
					selectedPeriod={selectedPeriod}
					text={"Year"}
					onPress={() => setSelectedPeriod("Year")}
				/>
			</View>

			<View
				style={{
					flexDirection: "row",
					alignItems: "center",
					justifyContent: "space-between",
					marginTop: 20,
				}}
			>
				<TouchableOpacity
					style={{
						paddingHorizontal: 12,
						paddingVertical: 12,
						borderRadius: 22,
						borderWidth: 1,
						borderColor: theme.colors.lightGreyTint,
					}}
					onPress={handlePrev}
				>
					<Entypo name="chevron-left" size={24} color="black" />
				</TouchableOpacity>
				<Text style={[theme.fonts.bodyMedium]}>{formatSelectedPeriod()}</Text>
				<TouchableOpacity
					style={{
						paddingHorizontal: 12,
						paddingVertical: 12,
						borderRadius: 22,
						borderWidth: 1,
						borderColor: theme.colors.lightGreyTint,
					}}
					onPress={handleNext}
					disabled={disableNext}
				>
					<Entypo name="chevron-right" size={24} color="black" />
				</TouchableOpacity>
			</View>

			<Text style={[theme.fonts.h5Medium, { paddingTop: 20 }]}>Activity</Text>
		</>
	);

	return (
		<SafeAreaView>
			<FlatList
				data={dataWithStatsListAdd}
				contentContainerStyle={{
					marginTop: 0,
					gap: 12,
					paddingHorizontal: 16,
					paddingBottom: 20,
				}}
				ListHeaderComponent={renderHeader}
				keyExtractor={(item, index) => `${item.category?.id} - ${index}`}
				renderItem={({ item }) =>
					React.isValidElement(item) ? (
						item // Render StatsListAdd directly
					) : (
						<CategorisedTransactionItem item={item} />
					)
				}
			/>
		</SafeAreaView>
	);
}
