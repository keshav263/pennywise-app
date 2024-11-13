import { View, Text, TouchableOpacity } from "react-native";
import React, { useState, useEffect } from "react";
import { BottomSheetModal, BottomSheetView } from "@gorhom/bottom-sheet";
import { AntDesign, FontAwesome } from "@expo/vector-icons";
import { useTheme } from "@/ThemeContext";
import { useSelector } from "react-redux";
import { RootState } from "@/app/store";
import { BudgetData, CategoryLimits } from "@/app/reducers/useBudgetSlice";
import Checkbox from "expo-checkbox"; // or your custom checkbox component
import Button from "../Themed/Button";
import { FlatList } from "react-native-gesture-handler";

interface BottomSheetProps {
	bottomSheetModalRef: React.RefObject<BottomSheetModal>;
	setData: (data: BudgetData) => void;
	data: BudgetData;
}

export default function MultiCategory(props: BottomSheetProps) {
	const { theme } = useTheme();
	const { categories } = useSelector((state: RootState) => state.category);

	// State to keep track of selected categories (CategoryLimits structure)
	const [selectedCategories, setSelectedCategories] = useState<CategoryLimits>(
		{}
	);
	const [selectAll, setSelectAll] = useState(true);

	// Initialize selected categories from the existing data
	useEffect(() => {
		setSelectedCategories(props.data.categoryLimits);
	}, [props.data]);

	// Toggle category selection
	const toggleCategory = (categoryId: number) => {
		setSelectedCategories((prevSelected) => {
			const isSelected = categoryId in prevSelected;
			if (isSelected) {
				// Remove category if already selected
				const { [categoryId]: removed, ...rest } = prevSelected;
				return rest;
			} else {
				// Add category with default amount
				return {
					...prevSelected,
					[categoryId]: 0, // Default limit, adjust as needed
				};
			}
		});
	};

	// Handle "Select All" toggle
	const handleSelectAll = () => {
		if (selectAll) {
			setSelectedCategories({}); // Deselect all
		} else {
			// Select all categories with default limits
			const allCategoryLimits: CategoryLimits = categories.reduce(
				(acc: CategoryLimits, category) => {
					acc[parseInt(category.id)] = 0; // Default limit
					return acc;
				},
				{}
			);
			setSelectedCategories(allCategoryLimits);
		}
		setSelectAll(!selectAll);
	};

	return (
		<BottomSheetModal
			ref={props.bottomSheetModalRef}
			index={0}
			style={{ flex: 1, zIndex: 1 }}
			snapPoints={["75%"]}
		>
			<BottomSheetView
				style={{ flex: 1, padding: 16, position: "relative", zIndex: 10 }}
			>
				<FlatList
					data={categories}
					numColumns={1} // Set to 1 to display one category per row
					contentContainerStyle={{
						gap: 12,
						zIndex: 10000,
						// marginBottom: 20,
						paddingBottom: 60,
						// backgroundColor: "red",
					}}
					ListHeaderComponent={
						<>
							<View
								style={{
									flexDirection: "row",
									alignItems: "center",
									justifyContent: "space-between",
								}}
							>
								<Text style={[theme.fonts.subtitle]}>
									Select Included Categories
								</Text>
								<AntDesign
									name="close"
									size={24}
									color="black"
									onPress={() => {
										props.bottomSheetModalRef.current?.dismiss();
									}}
								/>
							</View>
							<View
								style={{
									flexDirection: "row",
									alignItems: "center",
									justifyContent: "space-between",
									marginTop: 10,
								}}
							>
								<Text style={[theme.fonts.tinyMedium]}>
									{Object.keys(selectedCategories).length} categories selected
								</Text>
								<View style={{ flexDirection: "row", alignItems: "center" }}>
									<Checkbox
										value={selectAll}
										onValueChange={handleSelectAll}
										style={{
											marginRight: 8,
											borderRadius: 4,
											height: 16,
											width: 16,
										}}
									/>
									<Text style={[theme.fonts.bodyMedium]}>Select all</Text>
								</View>
							</View>
						</>
					}
					showsVerticalScrollIndicator={false}
					renderItem={({ item }) => {
						const isSelected = item.id in selectedCategories;
						return (
							<TouchableOpacity
								onPress={() => toggleCategory(parseInt(item.id))} // Toggle based on category ID
								style={{
									flexDirection: "row",
									alignItems: "center",
									justifyContent: "space-between",
									padding: 12,
									backgroundColor: theme.colors.lightBackground,
									borderRadius: 8,
									width: "100%", // Ensure it takes full width
									zIndex: -1,
								}}
							>
								<View style={{ flexDirection: "row", alignItems: "center" }}>
									<AntDesign
										name={item.icon}
										size={24}
										color={item.color}
										style={{ marginRight: 8 }}
									/>
									<Text>{item.name}</Text>
								</View>

								<Checkbox
									value={isSelected}
									onValueChange={() => toggleCategory(parseInt(item.id))}
									style={{
										borderRadius: 4,
										height: 20,
										width: 20,
									}}
								/>
							</TouchableOpacity>
						);
					}}
					keyExtractor={(item) => item.id.toString()}
				/>
				<Button
					style={{
						position: "absolute",
						bottom: 20,
						zIndex: 10000,
						right: 16,
					}}
					text="Done"
					loading={false}
					onPress={() => {
						props.setData((prev: BudgetData) => ({
							id: prev.id,
							month: prev.month,
							totalLimit: prev.totalLimit,
							categoryLimits: selectedCategories,
						}));
						props.bottomSheetModalRef.current?.close();
					}}
				/>
			</BottomSheetView>
		</BottomSheetModal>
	);
}
