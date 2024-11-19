import {
	View,
	Text,
	Dimensions,
	TouchableOpacity,
	StyleSheet,
} from "react-native";
import React, { useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import Header from "@/components/Header";
import { Divider, FAB } from "react-native-paper";
import { router, useLocalSearchParams } from "expo-router";
import { useSelector } from "react-redux";
import { RootState } from "@/app/store";
import { RecurringTransactionData } from "@/app/reducers/useRecurringTransactionSlice";
import { formatBalance, getLighterColor } from "@/app/services/utils";
import {
	AntDesign,
	FontAwesome5,
	MaterialCommunityIcons,
} from "@expo/vector-icons";
import { useTheme } from "@/ThemeContext";
import { CategoryData } from "@/app/reducers/useCategorySlice";
import { AccountData } from "@/app/reducers/useAccountSlice";
import { ScrollView } from "react-native-gesture-handler";

const { width: screenWidth } = Dimensions.get("window");

export default function index() {
	const { theme } = useTheme();
	const { recurringTransactionId } = useLocalSearchParams();

	const recurringTransaction = useSelector(
		(state: RootState) =>
			state.recurringTransaction.recurringTransactions.find(
				(e: RecurringTransactionData) =>
					e.id.toString() === recurringTransactionId
			) as RecurringTransactionData
	);

	const { categories } = useSelector((state: RootState) => state.category);

	const { accounts } = useSelector((state: RootState) => state.account);

	const [category, setCategory] = useState<CategoryData | null>(null);
	const [account, setAccount] = useState<AccountData | null>(null);

	useEffect(() => {
		if (recurringTransaction) {
			const foundCategory = categories.find(
				(c) => c.id.toString() === recurringTransaction.categoryId.toString()
			);

			const foundAccount = accounts.find(
				(a) => a.id.toString() === recurringTransaction.accountId.toString()
			);

			setAccount(foundAccount || null);

			setCategory(foundCategory || null); // Set category if found, otherwise null
		}
	}, [recurringTransaction]); // Re-run the effect whenever recurringTransaction changes

	if (!recurringTransaction) {
		return <Text>Loading...</Text>; // Handle loading state
	}

	if (!category) {
		return <Text>Category not found</Text>; // Handle error if category is not found
	}

	const horizontalPadding = 16;
	const listWidth = screenWidth - horizontalPadding * 2;

	return (
		<SafeAreaView style={{ paddingHorizontal: horizontalPadding, flex: 1 }}>
			<ScrollView contentContainerStyle={{ flex: 1 }} style={{ flex: 1 }}>
				<Header route={"/(tabs)/user"} text={"View recurring expense"} />
				<View style={{ gap: 12, marginTop: 60 }}>
					<Text
						style={[
							theme.fonts.bigTitleMedium,
							{ color: theme.colors.dark, textAlign: "center" },
						]}
					>
						{recurringTransaction.type === "EXPENSE" ? "-" : "+"}{" "}
						{formatBalance(Number(recurringTransaction.amount))}
					</Text>
				</View>

				<View
					style={{
						flexDirection: "row",
						alignItems: "center",
						marginVertical: 40,
					}}
				>
					<View style={{ alignItems: "center", gap: 6, width: "50%" }}>
						<Text style={[theme.fonts.captionRegular, { marginLeft: 8 }]}>
							Category
						</Text>
						<View style={{ flexDirection: "row", alignItems: "center" }}>
							<View
								style={{
									backgroundColor: getLighterColor(category?.color, 60),
									justifyContent: "center",
									alignItems: "center",
									borderRadius: 40,
									height: 24,
									width: 24,
								}}
							>
								<AntDesign
									name={category?.icon}
									size={18}
									color={category.color}
								/>
							</View>
							<Text style={[theme.fonts.bodyMedium, { marginLeft: 8 }]}>
								{category?.name}
							</Text>
						</View>
					</View>
					<View
						style={{
							height: 50,
							width: 1,
							backgroundColor: theme.colors.greyTint,
						}}
					/>
					<View style={{ alignItems: "center", gap: 6, width: "50%" }}>
						<Text style={[theme.fonts.captionRegular, { marginLeft: 8 }]}>
							Account
						</Text>
						<View style={{ flexDirection: "row", alignItems: "center" }}>
							<View
								style={{
									backgroundColor: getLighterColor(category?.color, 60),
									justifyContent: "center",
									alignItems: "center",
									borderRadius: 40,
									height: 24,
									width: 24,
								}}
							>
								<MaterialCommunityIcons
									name={"bank"}
									size={18}
									color={"black"}
								/>
							</View>
							<Text style={[theme.fonts.bodyMedium, { marginLeft: 8 }]}>
								{account?.name}
							</Text>
						</View>
					</View>
				</View>

				<View style={{ gap: 12, marginVertical: 10 }}>
					<Text style={[theme.fonts.captionRegular, { textAlign: "left" }]}>
						Name
					</Text>
					<Text style={[theme.fonts.bodyMedium, { textAlign: "left" }]}>
						{recurringTransaction.name}
					</Text>
				</View>

				<View style={{ gap: 12, marginVertical: 10 }}>
					<Text style={[theme.fonts.captionRegular]}>Frequency</Text>

					<Text style={[theme.fonts.bodyMedium]}>
						<Text style={{ textTransform: "capitalize" }}>
							{recurringTransaction.frequency.toLowerCase()}
						</Text>
					</Text>
				</View>

				<View style={{ gap: 12, marginVertical: 10 }}>
					<Text style={[theme.fonts.captionRegular]}>Start Date</Text>

					<Text style={[theme.fonts.bodyMedium]}>
						{new Date(recurringTransaction.startDate)
							.toISOString()
							.slice(0, 10)}
					</Text>
				</View>

				<View style={{ gap: 12, marginVertical: 10 }}>
					<Text style={[theme.fonts.captionRegular]}>Notes</Text>

					<Text style={[theme.fonts.bodyMedium]}>
						{recurringTransaction.notes?.length === 0
							? "None"
							: recurringTransaction.notes}
					</Text>
				</View>
				<Text
					style={[
						theme.fonts.captionMedium,
						{ color: theme.colors.primary, marginTop: 10 },
					]}
				>
					This expense will next take place on{" "}
					{new Date(recurringTransaction?.nextOccurrenceDate)
						.toISOString()
						.slice(0, 10)}
					.
				</Text>
			</ScrollView>
			<FAB
				icon="pencil"
				style={[styles.fab, { backgroundColor: theme.colors.primary }]}
				onPress={() =>
					router.replace(`/recurring-transactions/${recurringTransactionId}`)
				}
				color="#fff"
			/>
		</SafeAreaView>
	);
}

const styles = StyleSheet.create({
	fab: {
		position: "absolute",
		margin: 16,
		right: 0,
		bottom: 20,
		borderRadius: 40,
	},
});
