import React, { useEffect } from "react";
import { View, ActivityIndicator } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { useDispatch } from "react-redux";
import { configureAxios } from "./services/axios";
import { getUser } from "./reducers/useAuthSlice";
import { AppDispatch } from "./store";

const Index = () => {
	const dispatch = useDispatch<AppDispatch>();

	useEffect(() => {
		const fetchData = async () => {
			const token = await AsyncStorage.getItem("token");

			if (token) {
				// Configure axios with the token
				configureAxios(token);

				try {
					// Dispatch the getUser action to fetch user details
					const action = await dispatch(getUser());

					if (getUser.fulfilled.match(action)) {
						router.replace("/(tabs)/home");
					} else {
						router.replace("/default");
					}
				} catch (error) {
					console.log(error);
					router.replace("/default");
				}
			} else {
				console.log("default");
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
			<ActivityIndicator color="red" />
		</View>
	);
};

export default Index;
