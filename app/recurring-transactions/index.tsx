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
import { getAllRecurringTransaction } from "../reducers/useRecurringTransactionSlice";
import Toast from "react-native-root-toast";
import RecurringExpenseItem from "@/components/RecurringTransactionItem";
import RecurringTxnListAd from "@/components/advertisements/RecurringTxnListAd";

const { width: screenWidth, height: screenHeight } = Dimensions.get("window");

export default function Index() {
	const { recurringTransactions, status, isRecurringTransactionsFetched } =
		useSelector((state: RootState) => state.recurringTransaction);
	const { theme } = useTheme();
	const dispatch = useDispatch<AppDispatch>();

	// Horizontal padding
	const horizontalPadding = 16;
	const listWidth = screenWidth - horizontalPadding * 2;

	const getAll = useCallback(async () => {
		try {
			const action = await dispatch(getAllRecurringTransaction());

			if (getAllRecurringTransaction.fulfilled.match(action)) {
				return;
			} else if (getAllRecurringTransaction.rejected.match(action)) {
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
		if (!isRecurringTransactionsFetched) getAll();
	}, []);

	const interleaveAds = (data: any[]) => {
		const dataWithAds: any[] = [];
		data.forEach((item, index) => {
			dataWithAds.push({ type: "recurring", item });
			if ((index + 1) % 2 === 0) {
				dataWithAds.push({ type: "ad" });
			}
		});
		return dataWithAds;
	};

	const dataWithAds = interleaveAds(recurringTransactions);

	return (
		<SafeAreaView style={{ paddingHorizontal: horizontalPadding, flex: 1 }}>
			<Header route={"/(tabs)/user"} text={"Recurring Expenses"} />
			<FlatList
				data={dataWithAds}
				showsVerticalScrollIndicator={false}
				contentContainerStyle={{
					gap: 10,
					paddingTop: 20,
					paddingBottom: 40,
				}}
				renderItem={({ item }) => {
					if (item.type === "recurring") {
						return <RecurringExpenseItem item={item.item} />;
					} else if (item.type === "ad") {
						return <RecurringTxnListAd />;
					}
					return null;
				}}
				ListEmptyComponent={
					<View
						style={[
							styles.emptyContainer,
							{ width: listWidth, height: screenHeight - 104 },
						]}
					>
						<Text style={{ color: "#888", marginTop: 10 }}>
							No recurring transactions yet
						</Text>
					</View>
				}
			/>
			<FAB
				icon="plus"
				style={[styles.fab, { backgroundColor: theme.colors.primary }]}
				onPress={() => router.push("/recurring-transactions/add" as Href)}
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
