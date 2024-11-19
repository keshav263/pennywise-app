import { View, Text, TouchableOpacity } from "react-native";
import React, { useMemo } from "react";
import { RecurringTransactionData } from "@/app/reducers/useRecurringTransactionSlice";
import { formatBalance, getLighterColor } from "@/app/services/utils";
import { AntDesign } from "@expo/vector-icons";
import { useSelector } from "react-redux";
import { RootState } from "@/app/store";
import { CategoryData } from "@/app/reducers/useCategorySlice";
import { useTheme } from "@/ThemeContext";
import { Href, router } from "expo-router";

interface RecurringTransactionItemProps {
	item: RecurringTransactionData;
}

const defaultCategory: CategoryData = {
	id: "",
	name: "Unknown",
	color: "#cccccc",
	icon: "questioncircle",
	type: "",
	description: "",
};

export default function RecurringTransactionItem(
	props: RecurringTransactionItemProps
) {
	const { theme } = useTheme();
	const { categories } = useSelector((state: RootState) => state.category);

	const { accounts } = useSelector((state: RootState) => state.account);

	const category: CategoryData = useMemo(() => {
		return (
			categories.find(
				(c) => c.id.toString() === props.item.categoryId.toString()
			) || defaultCategory
		);
	}, [props.item.categoryId]);

	return (
		<TouchableOpacity
			onPress={() => {
				router.push(
					("/recurring-transactions/" + props.item.id + "/view") as Href
				);
			}}
			style={{
				flexDirection: "row",
				alignItems: "center",
				gap: 12,
				width: "100%",
			}}
		>
			<View
				style={{
					backgroundColor: getLighterColor(category.color, 60),
					width: 60,
					height: 60,
					borderRadius: 20,
					alignItems: "center",
					justifyContent: "center",
				}}
			>
				<AntDesign name={category.icon} color={category.color} size={25} />
			</View>
			<View
				style={{
					flexDirection: "row",
					alignItems: "center",
					justifyContent: "space-between",
					flex: 1,
				}}
			>
				<View style={{ gap: 6 }}>
					<Text style={[theme.fonts.subtitleMedium]}>{props.item.name}</Text>
					<Text
						style={[
							theme.fonts.captionRegular,
							{ color: theme.colors.greyTint },
						]}
					>
						{accounts.find((acc) => acc.id === props.item.accountId)?.name}
					</Text>
				</View>
				<View
					style={{ gap: 6, justifyContent: "flex-end", alignItems: "flex-end" }}
				>
					<Text style={[theme.fonts.subtitleMedium]}>
						{props.item.type === "EXPENSE" ? "-" : "+"}{" "}
						{formatBalance(props.item.amount)}
					</Text>
					<Text
						style={[
							theme.fonts.captionRegular,
							{ color: theme.colors.greyTint },
						]}
					>
						{props.item.frequency}
					</Text>
				</View>
			</View>
		</TouchableOpacity>
	);
}
