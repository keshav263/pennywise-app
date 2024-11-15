import { View, Text, FlatList, StyleSheet, Dimensions } from "react-native";
import React, { useEffect } from "react";
import { ActivityIndicator, FAB } from "react-native-paper";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../store";
import { getAllExpense } from "../reducers/useExpenseSlice";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "@/ThemeContext";
import Header from "@/components/Header";
import ExpenseItem from "@/components/ExpenseItem";
import { getAllIncome } from "../reducers/useIncomeSlice";
import IncomeItem from "@/components/IncomeItem";
import { router } from "expo-router";

const { width: screenWidth } = Dimensions.get("window");

export default function index() {
	const { incomes } = useSelector((state: RootState) => state.income);

	const { theme } = useTheme();

	// Horizontal padding
	const horizontalPadding = 16;
	const listWidth = screenWidth - horizontalPadding * 2;

	return (
		<SafeAreaView style={{ paddingHorizontal: 16, flex: 1 }}>
			<Header route={"/home"} text={"Incomes"} />
			<FlatList
				data={incomes}
				showsVerticalScrollIndicator={false}
				contentContainerStyle={{ gap: 10, paddingTop: 20, paddingBottom: 40 }}
				renderItem={({ item }) => {
					return <IncomeItem item={item} />;
				}}
				ListEmptyComponent={
					<View style={[styles.emptyContainer, { width: listWidth }]}>
						<Text style={{ color: "#888", marginTop: 10 }}>No incomes yet</Text>
					</View>
				}
			/>
			<FAB
				icon="plus"
				style={[styles.fab, { backgroundColor: theme.colors.primary }]}
				onPress={() => router.push("/(tabs)/txn")}
				color="#fff"
			/>
		</SafeAreaView>
	);
}
const styles = StyleSheet.create({
	emptyContainer: {
		flex: 1,
		justifyContent: "center",
		alignItems: "center",
	},
	fab: {
		position: "absolute",
		margin: 16,
		right: 0,
		bottom: 20,
		borderRadius: 40,
	},
});
