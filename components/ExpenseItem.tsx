import { View, Text } from "react-native";
import React from "react";
import { TransactionData } from "@/app/reducers/useExpenseSlice";
import { AntDesign, FontAwesome } from "@expo/vector-icons";
import { getLighterColor } from "@/app/services/utils";
import { useTheme } from "@/ThemeContext";
import { formatDistanceToNow } from "date-fns";

interface ExpenseProps {
	item: TransactionData;
}

export default function ExpenseItem(props: ExpenseProps) {
	console.log(JSON.stringify(props.item, null, 2));
	const { theme } = useTheme();

	const formattedDate = formatDistanceToNow(new Date(props.item.date), {
		addSuffix: true, // To add "ago"
	});

	const formattedAmount = new Intl.NumberFormat("en-IN", {
		style: "currency",
		currency: "INR",
	}).format(props.item.amount);

	return (
		<View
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
				<FontAwesome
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
					width: "80%",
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
						{props.item.account.name}
					</Text>
				</View>
				<View
					style={{ gap: 6, justifyContent: "flex-end", alignItems: "flex-end" }}
				>
					<Text style={[theme.fonts.subtitleMedium]}>- {formattedAmount}</Text>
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
		</View>
	);
}
