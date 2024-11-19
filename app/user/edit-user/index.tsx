import { View, Text, Alert } from "react-native";
import React, { useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/app/store";
import Header from "@/components/Header";
import { Avatar, IconButton, TextInput } from "react-native-paper";
import {
	updateUserDetails,
	uploadProfilePicture,
	UserState,
} from "@/app/reducers/useAuthSlice";
import { useTheme } from "@/ThemeContext";
import * as ImagePicker from "expo-image-picker";
import Button from "@/components/Themed/Button";
import { router } from "expo-router";

export default function index() {
	const { theme } = useTheme();
	const dispatch = useDispatch<AppDispatch>();
	const { firstName, lastName, displayPicture, email, status } = useSelector(
		(state: RootState) => state.auth
	);
	const [data, setData] = useState<UserState>({
		firstName: "",
		lastName: "",
		email: "",
		displayPicture: "",
	});

	useEffect(() => {
		setData({
			firstName: firstName,
			lastName: lastName,
			email: email,
			displayPicture: displayPicture,
		});
	}, [firstName, lastName, email, displayPicture]);

	const handleSelectPicture = async () => {
		// No permissions request is necessary for launching the image library
		let result = await ImagePicker.launchImageLibraryAsync({
			mediaTypes: ImagePicker.MediaTypeOptions.All,
			allowsEditing: true,
			aspect: [4, 3],
			quality: 1,
		});

		// console.log(result);

		if (!result.canceled) {
			const file = {
				uri: result.assets[0].uri,
				name: "profile_picture.jpg",
				type: "image/jpeg",
			} as unknown as File;

			const action = await dispatch(uploadProfilePicture(file));
			if (uploadProfilePicture.fulfilled.match(action)) {
				router.replace("/(tabs)/user");
				Alert.alert("Success", "Profile picture updated successfully.");
			} else {
				const errorMessage = action.payload as string;
				Alert.alert(
					"Error",
					errorMessage || "Failed to update profile picture."
				);
			}
		}
	};

	const handleSave = async () => {
		if (!data.firstName || !data.lastName) {
			Alert.alert("Error", "Details required");
			return;
		}

		try {
			// Editing an existing category
			const action = await dispatch(
				updateUserDetails({
					firstName: data.firstName,
					lastName: data.lastName,
					email: data.email,
				})
			);
			if (updateUserDetails.fulfilled.match(action)) {
				Alert.alert("Success", "User details edited successfully");
				router.replace("/(tabs)/user");
			} else if (updateUserDetails.rejected.match(action)) {
				const errorMessage = action.payload as string;
				Alert.alert("Error", errorMessage || "Something went wrong.");
			} else {
				Alert.alert("Error", "An unexpected error occurred.");
			}
		} catch (error) {
			// console.log(error);
		}
	};

	return (
		<SafeAreaView style={{ paddingHorizontal: 16, flex: 1 }}>
			<Header route={null} text="Edit user" />

			<View
				style={{
					alignItems: "center",
					justifyContent: "center",
					marginBottom: 20,
					marginTop: 20,
				}}
			>
				{/* Avatar with pencil icon overlay */}
				<View style={{ position: "relative" }}>
					<Avatar.Image
						size={120}
						source={{
							uri: data.displayPicture || "https://via.placeholder.com/48",
						}}
						style={{ backgroundColor: theme.colors.background }}
					/>
					<IconButton
						icon="pencil"
						size={20}
						style={{
							position: "absolute",
							right: -10,
							bottom: -10,
							backgroundColor: theme.colors.primary,
						}}
						iconColor="white"
						containerColor="white"
						onPress={handleSelectPicture}
					/>
				</View>
			</View>

			<View style={{ rowGap: 12 }}>
				<TextInput
					placeholder="First Name"
					mode="outlined"
					value={data.firstName}
					onChangeText={(firstName) => setData({ ...data, firstName })}
					keyboardType="ascii-capable"
					autoCapitalize="none"
					style={{
						backgroundColor: theme.colors.background,
					}}
					outlineStyle={{
						borderRadius: 12,
						borderColor: theme.colors.lightGreyTint,
					}}
				/>
				<TextInput
					placeholder="Last Name"
					mode="outlined"
					value={data.lastName}
					onChangeText={(lastName) => setData({ ...data, lastName })}
					keyboardType="ascii-capable"
					autoCapitalize="none"
					style={{
						backgroundColor: theme.colors.background,
					}}
					outlineStyle={{
						borderRadius: 12,
						borderColor: theme.colors.lightGreyTint,
					}}
				/>

				<TextInput
					placeholder="Email"
					mode="outlined"
					value={data.email}
					onChangeText={(email) => setData({ ...data, email })}
					keyboardType="email-address"
					autoCapitalize="none"
					style={{
						backgroundColor: theme.colors.background,
					}}
					outlineStyle={{
						borderRadius: 12,
						borderColor: theme.colors.lightGreyTint,
					}}
				/>
			</View>
			<Button
				loading={status === "loading"}
				style={{
					position: "absolute",
					backgroundColor: theme.colors.primary,
					bottom: 24,
					alignSelf: "center",
					width: "100%",
				}}
				text="Save"
				onPress={handleSave}
			></Button>
		</SafeAreaView>
	);
}
