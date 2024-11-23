import { View, Text, FlatList, StyleSheet } from "react-native";
import React, { useEffect } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { AntDesign } from "@expo/vector-icons";
import { useTheme } from "@/ThemeContext";
import CategoryItem from "@/components/CategoryItem";
import { useDispatch, useSelector } from "react-redux"; // Adjust import based on your store setup
import { CategoryData, getAllCategory } from "@/app/reducers/useCategorySlice";
import { AppDispatch, RootState } from "@/app/store";
import { Href, router } from "expo-router";
import Header from "@/components/Header";
import { FAB } from "react-native-paper";

const Categories = () => {
	const { theme } = useTheme();
	const categories = useSelector(
		(state: RootState) => state.category.categories
	);

	return (
		<SafeAreaView style={{ paddingHorizontal: 16 }}>
			<Header route={null} text="Categories" />
			<FlatList
				data={[...categories]}
				numColumns={2}
				columnWrapperStyle={{ justifyContent: "space-between" }}
				showsVerticalScrollIndicator={false}
				contentContainerStyle={{ gap: 12, marginTop: 12, paddingBottom: 40 }}
				renderItem={({ item }) => {
					return (
						<CategoryItem
							route={`/user/categories/${item.id}` as Href}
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
			<FAB
				icon="plus"
				style={[styles.fab, { backgroundColor: theme.colors.primary }]}
				onPress={() => router.push("/user/categories/add")}
				color="#fff"
			/>
		</SafeAreaView>
	);
};

const styles = StyleSheet.create({
	fab: {
		position: "absolute",
		margin: 16,
		right: 0,
		bottom: 40,
		borderRadius: 40,
	},
});

export default Categories;
