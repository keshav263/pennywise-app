// Index.tsx
import React from "react";
import { View, Text, FlatList, StyleSheet, Dimensions } from "react-native";
import { FAB } from "react-native-paper";
import { useSelector } from "react-redux";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "@/ThemeContext";
import Header from "@/components/Header";
import ExpenseItem from "@/components/ExpenseItem";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { RootState } from "../store";
import ExpenseListAd from "@/components/advertisements/ExpenseListAd";

const { width: screenWidth, height: screenHeight } = Dimensions.get("window");

export default function Index() {
	const { expenses } = useSelector((state: RootState) => state.expense);
	const { theme } = useTheme();

	// Horizontal padding
	const horizontalPadding = 16;
	const listWidth = screenWidth - horizontalPadding * 2;

	// Function to insert ads after every 5 items
	const interleaveAds = (data: any[]) => {
		const dataWithAds: any[] = [];
		data.forEach((item, index) => {
			dataWithAds.push({ type: "expense", item });
			if ((index + 1) % 5 === 0) {
				dataWithAds.push({ type: "ad" });
			}
		});
		return dataWithAds;
	};

	const dataWithAds = interleaveAds(expenses);

	return (
		<SafeAreaView style={{ paddingHorizontal: horizontalPadding, flex: 1 }}>
			<Header route={"/home"} text={"Expenses"} />
			<FlatList
				data={dataWithAds}
				showsVerticalScrollIndicator={false}
				contentContainerStyle={{
					gap: 10,
					paddingTop: 20,
					paddingBottom: 40,
				}}
				renderItem={({ item }) => {
					if (item.type === "expense") {
						return <ExpenseItem item={item.item} />;
					} else if (item.type === "ad") {
						return <ExpenseListAd />;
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
