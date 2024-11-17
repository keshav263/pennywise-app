import React, { useCallback, useEffect } from "react";
import { View, Text, FlatList, StyleSheet, Dimensions } from "react-native";
import { ActivityIndicator, FAB } from "react-native-paper";
import { useDispatch, useSelector } from "react-redux";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "@/ThemeContext";
import Header from "@/components/Header";
import ExpenseItem from "@/components/ExpenseItem";
import { Ionicons } from "@expo/vector-icons";
import { Href, router } from "expo-router";
import { AppDispatch, RootState } from "../store";
import { getAllRecurringExpenses } from "../reducers/useRecurringExpenseSlice";
import Toast from "react-native-root-toast";
import RecurringExpenseItem from "@/components/RecurringExpenseItem";

const { width: screenWidth } = Dimensions.get("window");

export default function Index() {
	const { recurringExpenses, status, isRecurringExpensesFetched } = useSelector(
		(state: RootState) => state.recurringExpense
	);
	const { theme } = useTheme();
	const dispatch = useDispatch<AppDispatch>();

	// Horizontal padding
	const horizontalPadding = 16;
	const listWidth = screenWidth - horizontalPadding * 2;

	const getAll = useCallback(async () => {
		try {
			const action = await dispatch(getAllRecurringExpenses());

			if (getAllRecurringExpenses.fulfilled.match(action)) {
				return;
			} else if (getAllRecurringExpenses.rejected.match(action)) {
				Toast.show("Something went wrong. Please try again later", {
					duration: Toast.durations.SHORT,
					position: Toast.positions.CENTER,
				});
				return;
			} else {
				Toast.show("Something went wrong. Please try again", {
					duration: Toast.durations.SHORT,
					position: Toast.positions.CENTER,
				});
				return;
			}
		} catch (error) {
			console.log(error);
		}
	}, []);

	useEffect(() => {
		if (!isRecurringExpensesFetched) getAll();
	}, []);

	return (
		<SafeAreaView style={{ paddingHorizontal: horizontalPadding, flex: 1 }}>
			<Header route={"/home"} text={"Recurring Expenses"} />
			<FlatList
				data={recurringExpenses}
				showsVerticalScrollIndicator={false}
				contentContainerStyle={{
					gap: 10,
					paddingTop: 20,
					paddingBottom: 40,
				}}
				renderItem={({ item }) => {
					return <RecurringExpenseItem item={item} />;
				}}
				ListEmptyComponent={
					<View style={[styles.emptyContainer, { width: listWidth }]}>
						<Text style={{ color: "#888", marginTop: 10 }}>
							No recurring expenses yet
						</Text>
					</View>
				}
			/>
			<FAB
				icon="plus"
				style={[styles.fab, { backgroundColor: theme.colors.primary }]}
				onPress={() => router.push("/recurring-expenses/add" as Href)}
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
