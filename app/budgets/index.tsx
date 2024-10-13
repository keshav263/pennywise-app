import React from "react";
import { View, Text, FlatList, StyleSheet, Dimensions } from "react-native";
import { ActivityIndicator, FAB } from "react-native-paper";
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
import TextButton from "@/components/Themed/TextButton";

const { width: screenWidth } = Dimensions.get("window");

export default function Index() {
	const { budgets } = useSelector((state: RootState) => state.budget);
	const { theme } = useTheme();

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
					return <BudgetItem item={item} />;
				}}
				ListEmptyComponent={
					<View style={[styles.emptyContainer, { width: listWidth }]}>
						<Text style={[theme.fonts.h5Regular]}>No budgets yet</Text>
						<TextButton
							loading={false}
							text="Set up"
							onPress={() => {
								router.push("/budgets/add");
							}}
						></TextButton>
					</View>
				}
			/>
			<FAB
				icon="plus"
				style={[styles.fab, { backgroundColor: theme.colors.primary }]}
				onPress={() => router.push("/budgets/add")}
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
