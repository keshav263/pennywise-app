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
import { getAllIncome } from "../reducers/useIncomeSlice";
import IncomeItem from "@/components/IncomeItem";

export default function index() {
	const { incomes } = useSelector((state: RootState) => state.income);

	return (
		<SafeAreaView style={{ paddingHorizontal: 16, flex: 1 }}>
			<Header route={"/home"} text={"Incomes"} />
			<FlatList
				data={incomes}
				style={{ marginTop: 20 }}
				contentContainerStyle={{ gap: 10 }}
				renderItem={({ item }) => {
					return <IncomeItem item={item} />;
				}}
			/>
		</SafeAreaView>
	);
}
