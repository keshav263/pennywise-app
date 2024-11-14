import {
	View,
	Text,
	TouchableOpacity,
	FlatList,
	Dimensions,
} from "react-native";
import React, { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "@/ThemeContext";
import { AntDesign, Entypo, MaterialCommunityIcons } from "@expo/vector-icons";
import TimelineButton from "@/components/TimelineButton";
import { Divider } from "react-native-paper";
import { useSelector } from "react-redux";
import { RootState } from "../store"; // Utility function for filtering
import { formatBalance, getTransactionsForPeriod } from "../services/utils";
import dayjs from "dayjs";
import BarGraph from "@/components/graphs/BarGraph";
import ExpenseItem from "@/components/ExpenseItem";
import SendVerifyEmail from "@/components/screens/SendVerifyEmail";

export default function Stats() {
	const { theme } = useTheme();
	const { expenses } = useSelector((state: RootState) => state.expense);
	const { incomes } = useSelector((state: RootState) => state.income);
	const { categories } = useSelector((state: RootState) => state.category);
	const { emailVerified } = useSelector((state: RootState) => state.auth);

	const [selectedPeriod, setSelectedPeriod] = useState("Month");
	const [currentDate, setCurrentDate] = useState(dayjs()); // Initialize with current date

	// Utility function to filter expenses and incomes by the selected period
	const {
		totalIncome,
		totalExpenses,
		balance,
		filteredIncomes,
		filteredExpenses,
	} = getTransactionsForPeriod(incomes, expenses, selectedPeriod, currentDate);

	// console.log({ totalExpenses, totalIncome });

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
				return currentDate.format("DD MMM YYYY"); // e.g., 20 Sep 2024
			case "Week":
				const startOfWeek = currentDate.startOf("week");
				const endOfWeek = currentDate.endOf("week");
				return `${startOfWeek.format("DD MMM")} - ${endOfWeek.format(
					"DD MMM YYYY"
				)}`; // e.g., 16-23 Sep 2024
			case "Month":
				return currentDate.format("MMM YYYY"); // e.g., Sep 2024
			case "Year":
				return currentDate.format("YYYY"); // e.g., 2024
			default:
				return "";
		}
	};

	// Disable right arrow if current date is today for all periods
	const disableNext =
		(selectedPeriod === "Day" && currentDate.isSame(dayjs(), "day")) ||
		(selectedPeriod === "Week" && currentDate.isSame(dayjs(), "week")) ||
		(selectedPeriod === "Month" && currentDate.isSame(dayjs(), "month")) ||
		(selectedPeriod === "Year" && currentDate.isSame(dayjs(), "year"));

	const combinedTransactions = [
		...filteredIncomes.map((income) => ({ ...income, type: "income" })),
		...filteredExpenses.map((expense) => ({ ...expense, type: "expense" })),
	].sort((a, b) => dayjs(b.date).diff(dayjs(a.date)));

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
					// paddingHorizontal: 16,
				}}
			>
				<Text style={[theme.fonts.h4Medium]}>Analysis</Text>
				{/* <TouchableOpacity
					style={{
						flexDirection: "row",
						alignItems: "center",
						justifyContent: "center",
						gap: 10,
					}}
					onPress={() => {}}
				>
					<MaterialCommunityIcons
						name="export-variant"
						size={24}
						color="black"
					/>
				</TouchableOpacity> */}
			</View>

			<View
				style={{
					backgroundColor: theme.colors.darkTint,
					borderRadius: 40,
					// marginHorizontal: 16,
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
						Balance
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
					// paddingHorizontal: 16,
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
					// paddingHorizontal: 16,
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

			{/* Activity Title */}
			<Text style={[theme.fonts.h5Medium, { paddingTop: 20 }]}>Activity</Text>
		</>
	);

	return (
		<SafeAreaView style={{}}>
			<FlatList
				data={combinedTransactions}
				ListHeaderComponent={renderHeader}
				keyExtractor={(item) => `${item.id}-${item.type}`}
				renderItem={({ item }) => {
					return <ExpenseItem item={item} />;
				}}
				contentContainerStyle={{
					marginTop: 0,
					gap: 12,
					paddingHorizontal: 16,
					paddingBottom: 20,
				}}
			/>
		</SafeAreaView>
	);
}
