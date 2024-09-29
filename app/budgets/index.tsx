import React from "react";
import { View, Text, FlatList, StyleSheet, Dimensions } from "react-native";
import { ActivityIndicator } from "react-native-paper";
import { useSelector } from "react-redux";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "@/ThemeContext";
import Header from "@/components/Header";
import ExpenseItem from "@/components/ExpenseItem";
import { Ionicons } from "@expo/vector-icons";
import { RootState } from "../store";
import Button from "@/components/Themed/Button";
import { router } from "expo-router";
import BudgetItem from "@/components/BudgetItem";

const { width: screenWidth } = Dimensions.get("window");

export default function Index() {
	const { budgets } = useSelector((state: RootState) => state.budget);
	const theme = useTheme();

	// Horizontal padding
	const horizontalPadding = 16;
	const listWidth = screenWidth - horizontalPadding * 2;

	return (
		<SafeAreaView style={{ paddingHorizontal: horizontalPadding, flex: 1 }}>
			<Header route={"/home"} text={"Budgets"} />
			<FlatList
				data={budgets}
				style={{ marginTop: 20 }}
				contentContainerStyle={{ gap: 10, flex: 1 }}
				renderItem={({ item }) => {
					// return <ExpenseItem item={item} />;
					return <BudgetItem item={item} />;
				}}
				ListEmptyComponent={
					<View style={[styles.emptyContainer, { width: listWidth }]}>
						<Text style={{ color: "#888", marginTop: 10 }}>No budgets yet</Text>
						<Button
							loading={false}
							text="Set up"
							onPress={() => {
								router.push("/budgets/add");
							}}
						></Button>
					</View>
				}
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
});
