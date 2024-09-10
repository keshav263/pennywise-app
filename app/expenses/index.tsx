import { View, Text, FlatList } from "react-native";
import React, { useEffect } from "react";
import { ActivityIndicator } from "react-native-paper";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../store";
import { getAllExpense } from "../reducers/useExpenseSlice";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "@/ThemeContext";
import Header from "@/components/Header";
import ExpenseItem from "@/components/ExpenseItem";

export default function index() {
	const { expenses } = useSelector((state: RootState) => state.expense);

	return (
		<SafeAreaView style={{ paddingHorizontal: 16, flex: 1 }}>
			<Header route={"/home"} text={"Expenses"} />
			<FlatList
				data={expenses}
				style={{ marginTop: 20 }}
				contentContainerStyle={{ gap: 10 }}
				renderItem={({ item }) => {
					return <ExpenseItem item={item} />;
				}}
			/>
		</SafeAreaView>
	);
}
