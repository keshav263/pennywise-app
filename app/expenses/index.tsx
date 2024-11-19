import React from "react";
import { View, Text, FlatList, StyleSheet, Dimensions } from "react-native";
import { ActivityIndicator, FAB } from "react-native-paper";
import { useSelector } from "react-redux";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "@/ThemeContext";
import Header from "@/components/Header";
import ExpenseItem from "@/components/ExpenseItem";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { RootState } from "../store";

const { width: screenWidth, height: screenHeight } = Dimensions.get("window");

export default function Index() {
	const { expenses } = useSelector((state: RootState) => state.expense);
	const { theme } = useTheme();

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
					<View
						style={[
							styles.emptyContainer,
							{ width: listWidth, height: screenHeight - 104 },
						]}
					>
						<Text style={{ color: "#888", marginTop: 10 }}>
							No expenses yet
						</Text>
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
