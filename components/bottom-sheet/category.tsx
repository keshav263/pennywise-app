import { View, Text, TouchableOpacity, Alert } from "react-native";
import React, { useEffect, useRef, useState } from "react";
import { BottomSheetModal, BottomSheetView } from "@gorhom/bottom-sheet";
import {
	AntDesign,
	Feather,
	FontAwesome,
	MaterialCommunityIcons,
} from "@expo/vector-icons";
import { useTheme } from "@/ThemeContext";
import { TextInput } from "react-native-paper";
import {
	AccountData,
	createAccount,
	editAccount,
} from "@/app/reducers/useAccountSlice";
import PaymentModeBottomSheet from "./paymentMode";
import Button from "../Themed/Button";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/app/store";
import { router } from "expo-router";
import CategoryToggleItem from "../CategoryToggleItem";
import {
	TransactionData,
	TransactionPopulatedData,
} from "@/app/reducers/useExpenseSlice";
import { CategoryData } from "@/app/reducers/useCategorySlice";
import { FlatList } from "react-native-gesture-handler";

interface BottomSheetProps {
	bottomSheetModalRef: React.RefObject<BottomSheetModal>;
	setData: (data: TransactionPopulatedData) => void;
	data: TransactionPopulatedData;
}

export default function Category(props: BottomSheetProps) {
	const { theme } = useTheme();
	const { categories } = useSelector((state: RootState) => state.category);

	const handleToggle = (state: CategoryData) => {
		props.setData({
			...props.data,
			category: state,
		});
	};

	return (
		<>
			<BottomSheetModal
				ref={props.bottomSheetModalRef}
				index={1}
				snapPoints={["25%", "75%"]}
			>
				<BottomSheetView style={{ flex: 1, padding: 16 }}>
					<View
						style={{
							flexDirection: "row",
							alignItems: "center",
							justifyContent: "space-between",
						}}
					>
						<Text style={[theme.fonts.subtitle]}>Select Category</Text>
						<AntDesign
							name="close"
							size={24}
							color="black"
							onPress={() => {
								props.bottomSheetModalRef.current?.dismiss();
							}}
						/>
					</View>
					<FlatList
						data={categories}
						numColumns={4}
						columnWrapperStyle={
							{
								// justifyContent: "space-between",
							}
						}
						contentContainerStyle={{ gap: 12 }}
						renderItem={({ item }) => {
							return (
								<CategoryToggleItem
									item={item}
									onPress={handleToggle}
									data={props.data}
									bottomSheetModalRef={props.bottomSheetModalRef}
								/>
							);
						}}
						keyExtractor={(item) => item.id}
					/>
				</BottomSheetView>
			</BottomSheetModal>
		</>
	);
}
