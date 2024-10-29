import { View, Text, FlatList } from "react-native";
import React, { useEffect } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { AntDesign } from "@expo/vector-icons";
import { useTheme } from "@/ThemeContext";
import CategoryItem from "@/components/CategoryItem";
import { useDispatch, useSelector } from "react-redux"; // Adjust import based on your store setup
import { CategoryData, getAllCategory } from "@/app/reducers/useCategorySlice";
import { AppDispatch, RootState } from "@/app/store";
import { router } from "expo-router";
import Header from "@/components/Header";

const Categories = () => {
	const { theme } = useTheme();
	const categories = useSelector(
		(state: RootState) => state.category.categories
	);
	const dispatch = useDispatch<AppDispatch>();

	// console.log(categories);

	useEffect(() => {
		dispatch(getAllCategory());
	}, []);

	return (
		<SafeAreaView style={{ paddingHorizontal: 16 }}>
			<Header route={null} text="Categories" />
			<FlatList
				data={[
					...categories,
					{
						id: "add",
						isAdding: true,
						name: "Add",
						color: theme.colors.primary,
						icon: "plus",
						route: "/user/categories/add",
					},
				]}
				numColumns={2}
				columnWrapperStyle={{ justifyContent: "space-between" }}
				contentContainerStyle={{ gap: 12, marginTop: 12, paddingBottom: 40 }}
				renderItem={({ item }) => {
					return (
						<CategoryItem
							route={`/user/categories/${item.id}`}
							name={item.name}
							key={item.id}
							icon={item.icon}
							color={item.color}
							// Adjust other props as needed
						/>
					);
				}}
				keyExtractor={(item) => item.id}
			/>
		</SafeAreaView>
	);
};

export default Categories;
