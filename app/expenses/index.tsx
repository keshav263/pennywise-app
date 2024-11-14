import React from "react";
import { View, Text, FlatList, StyleSheet, Dimensions } from "react-native";
import { ActivityIndicator } from "react-native-paper";
import { useSelector } from "react-redux";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "@/ThemeContext";
import Header from "@/components/Header";
import ExpenseItem from "@/components/ExpenseItem";
import { Ionicons } from "@expo/vector-icons";

const { width: screenWidth } = Dimensions.get("window");

export default function Index() {
	const { expenses } = useSelector((state: RootState) => state.expense);
	const theme = useTheme();

	// Horizontal padding
	const horizontalPadding = 16;
	const listWidth = screenWidth - horizontalPadding * 2;

	return (
		<SafeAreaView style={{ paddingHorizontal: horizontalPadding, flex: 1 }}>
			<Header route={"/home"} text={"Expenses"} />
			<FlatList
				data={expenses}
				showsVerticalScrollIndicator={false}
				contentContainerStyle={{
					gap: 10,
					paddingTop: 20,
					paddingBottom: 40,
				}}
				renderItem={({ item }) => {
					return <ExpenseItem item={item} />;
				}}
				ListEmptyComponent={
					<View style={[styles.emptyContainer, { width: listWidth }]}>
						<Text style={{ color: "#888", marginTop: 10 }}>
							No expenses yet
						</Text>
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
