import { View, Text } from "react-native";
import React, { useEffect } from "react";
import { ActivityIndicator } from "react-native-paper";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../store";
import { getAllExpense } from "../reducers/useExpenseSlice";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "@/ThemeContext";

export default function index() {
	const { theme } = useTheme();
	const { accounts, status } = useSelector((state: RootState) => state.account);
	const dispatch = useDispatch<AppDispatch>();

	useEffect(() => {
		dispatch(getAllExpense());
	}, []);

	if (status === "loading") {
		return (
			<SafeAreaView
				style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
			>
				<ActivityIndicator size="large" color={theme.colors.primary} />
			</SafeAreaView>
		);
	}

	return (
		<View>
			<Text>index</Text>
		</View>
	);
}
