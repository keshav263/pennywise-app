import React, { useEffect } from "react";
import { View, ActivityIndicator } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { useDispatch } from "react-redux";
import { getUser } from "./reducers/useAuthSlice";
import { AppDispatch } from "./store";
import { useTheme } from "@/ThemeContext";

const Index = () => {
	const dispatch = useDispatch<AppDispatch>();
	const { theme } = useTheme();

	useEffect(() => {
		const fetchData = async () => {
			const token = await AsyncStorage.getItem("token");
			if (token) {
				try {
					// Dispatch the getUser action to fetch user details
					const action = await dispatch(getUser());

					if (getUser.fulfilled.match(action)) {
						router.replace("/(tabs)/home");
					} else {
						router.replace("/default");
					}
				} catch (error) {
					console.log({ error });
					router.replace("/default");
				}
			} else {
				router.replace("/default");
			}
		};

		fetchData();
	}, [dispatch]);

	return (
		<View
			style={{
				alignItems: "center",
				justifyContent: "center",
				flex: 1,
			}}
		>
			<ActivityIndicator size="large" color={theme.colors.primary} />
		</View>
	);
};

export default Index;
