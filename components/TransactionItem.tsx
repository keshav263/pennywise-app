import { View, Text, TouchableOpacity } from "react-native";
import React from "react";
import { TransactionData } from "@/app/reducers/useExpenseSlice";
import { AntDesign, FontAwesome } from "@expo/vector-icons";
import { getLighterColor } from "@/app/services/utils";
import { useTheme } from "@/ThemeContext";
import { formatDistanceToNow } from "date-fns";
import { useSelector } from "react-redux";
import { RootState } from "@/app/store";
import { router } from "expo-router";

interface IncomeProps {
	item: TransactionData;
}

export default function TransactionItem(props: IncomeProps) {
	const { theme } = useTheme();

	const { accounts } = useSelector((state: RootState) => state.account);

	const formattedDate = formatDistanceToNow(new Date(props.item.date), {
		addSuffix: true, // To add "ago"
	});

	const formattedAmount = new Intl.NumberFormat("en-IN", {
		style: "currency",
		currency: "INR",
	}).format(Number(props.item.amount));

	return (
		<TouchableOpacity
			onPress={() => {
				if (props.item.type === "TRANSFER") return;

				router.push({
					pathname: "/(tabs)/txn",
					params: {
						transactionId: props.item.id,
						transactionType: props.item.type,
					},
				});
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
					backgroundColor: getLighterColor(props.item.category.color, 60),
					width: 60,
					height: 60,
					borderRadius: 20,
					alignItems: "center",
					justifyContent: "center",
				}}
			>
				<AntDesign
					name={props.item.category.icon}
					color={props.item.category.color}
					size={25}
				/>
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
					<Text style={[theme.fonts.subtitleMedium]}>
						{props.item.category.name}
					</Text>
					<Text
						style={[
							theme.fonts.captionRegular,
							{ color: theme.colors.greyTint },
						]}
					>
						{accounts.find((acc) => acc.id === props.item.account)?.name}
					</Text>
				</View>
				<View
					style={{ gap: 6, justifyContent: "flex-end", alignItems: "flex-end" }}
				>
					<Text style={[theme.fonts.subtitleMedium]}>
						{props.item.type === "EXPENSE" ? "-" : ""}
						{props.item.type === "INCOME" ? "-" : ""}
						{props.item.direction === "in" ? "+" : ""}
						{props.item.direction === "out" ? "-" : ""}

						{formattedAmount}
					</Text>
					<Text
						style={[
							theme.fonts.captionRegular,
							{ color: theme.colors.greyTint },
						]}
					>
						{formattedDate}
					</Text>
				</View>
			</View>
		</TouchableOpacity>
	);
}
