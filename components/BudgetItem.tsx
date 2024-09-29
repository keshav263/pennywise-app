import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { useTheme } from "@/ThemeContext";
import { BudgetData } from "@/app/reducers/useBudgetSlice";
import { formatBalance, formatDateToMonthYear } from "@/app/services/utils";

interface Props {
	item: BudgetData;
}

export default function BudgetItem(props: Props) {
	const { theme } = useTheme();
	return (
		<View
			style={{
				padding: 16,
				borderRadius: 10,
				backgroundColor: theme.colors.background,
			}}
		>
			<View style={{ gap: 20 }}>
				<View style={{ gap: 6 }}>
					<Text style={[theme.fonts.h5Medium]}>
						{formatDateToMonthYear(props.item.month)}
					</Text>
					<Text style={[theme.fonts.captionRegular]}>
						Budget: {formatBalance(parseInt(props.item.totalLimit))}
					</Text>
				</View>
				<View style={{ gap: 6 }}>
					<Text style={[theme.fonts.captionRegular]}>Total Spent</Text>
				</View>
				<View style={{ gap: 6 }}>
					<Text style={[theme.fonts.captionRegular]}>Available Budget</Text>
				</View>
			</View>
		</View>
	);
}

const styles = StyleSheet.create({});
