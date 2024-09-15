import { View, Text, TouchableOpacity } from "react-native";
import React from "react";
import { useTheme } from "@/ThemeContext";
import { AntDesign } from "@expo/vector-icons";
import { router } from "expo-router";
import { CategoryData } from "@/app/reducers/useCategorySlice";
import { getLighterColor } from "@/app/services/utils";
import { BottomSheetModal } from "@gorhom/bottom-sheet";
import {
	TransactionData,
	TransactionPopulatedData,
} from "@/app/reducers/useExpenseSlice";

interface CategoryToggleItemData {
	item: CategoryData;
	onPress: (category: CategoryData) => void;
	data: TransactionPopulatedData;
	bottomSheetModalRef: React.RefObject<BottomSheetModal>;
}

export default function CategoryToggleItem(props: CategoryToggleItemData) {
	const { theme } = useTheme();

	return (
		<TouchableOpacity
			style={{
				backgroundColor: theme.colors.background,
				borderColor: theme.colors.primary,
				alignItems: "center",
				justifyContent: "center",
				height: 120,
				gap: 12,
				width: "25%",
				borderRadius: 10,
			}}
			onPress={() => {
				props.onPress(props.item);
				props.bottomSheetModalRef.current?.dismiss();
			}}
		>
			<View
				style={{
					backgroundColor: getLighterColor(props.item.color, 60),
					width: 40,
					height: 40,
					borderRadius: 30,
					alignItems: "center",
					justifyContent: "center",
				}}
			>
				<AntDesign name={props.item.icon} size={28} color={props.item.color} />
			</View>
			<Text
				ellipsizeMode="tail"
				numberOfLines={1}
				style={[theme.fonts.body, { color: theme.colors.dark }]}
			>
				{props.item.name}
			</Text>
		</TouchableOpacity>
	);
}
