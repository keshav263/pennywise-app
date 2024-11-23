import { View, Text, TouchableOpacity } from "react-native";
import React from "react";
import { useTheme } from "@/ThemeContext";
import { AntDesign } from "@expo/vector-icons";
import { router } from "expo-router";
import { CategoryData } from "@/app/reducers/useCategorySlice";
import { getLighterColor } from "@/app/services/utils";

export default function CategoryItem(props: CategoryData) {
	const { theme } = useTheme();

	// console.log({ props });

	if (props.isAdding) {
		return (
			<TouchableOpacity
				style={{
					borderWidth: 1,
					backgroundColor: theme.colors.background,
					borderStyle: "dashed",
					borderColor: theme.colors.primary,
					width: "48%",
					alignItems: "center",
					justifyContent: "center",
					height: 140,
					gap: 12,
					borderRadius: 10,
				}}
				onPress={() => {
					router.push(props.route);
				}}
			>
				<AntDesign name="plus" size={28} color={theme.colors.primary} />
				<Text style={[theme.fonts.bodyMedium, { color: theme.colors.primary }]}>
					Add
				</Text>
			</TouchableOpacity>
		);
	}

	return (
		<TouchableOpacity
			style={{
				backgroundColor: theme.colors.background,
				borderColor: theme.colors.primary,
				width: "48%",
				alignItems: "center",
				justifyContent: "center",
				height: 140,
				gap: 12,
				borderRadius: 10,
			}}
			onPress={() => {
				router.push(props.route);
			}}
		>
			<View
				style={{
					backgroundColor: getLighterColor(props.color, 60),
					width: 60,
					height: 60,
					borderRadius: 30,
					alignItems: "center",
					justifyContent: "center",
				}}
			>
				<AntDesign name={props.icon} size={28} color={props.color} />
			</View>
			<Text
				style={[
					theme.fonts.body,
					{ color: theme.colors.dark, textAlign: "center" },
				]}
			>
				{props.name}
			</Text>
		</TouchableOpacity>
	);
}
