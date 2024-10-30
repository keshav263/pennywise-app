import React, { useState } from "react";
import { Pressable, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import AntDesign from "@expo/vector-icons/AntDesign";
import { useTheme } from "@/ThemeContext";
import Button from "@/components/Themed/Button";
import { TextInput, Text } from "react-native-paper";
import { router } from "expo-router";
import { AppDispatch, RootState } from "@/app/store";
import { useDispatch, useSelector } from "react-redux";
import { registerUser } from "./reducers/useAuthSlice";
import Toast from "react-native-root-toast";

export default function Signup() {
	const { theme } = useTheme();
	const [passwordVisible, setPasswordVisible] = useState(false);
	const [firstName, setFirstName] = useState("");
	const dispatch = useDispatch<AppDispatch>();
	const [lastName, setLastName] = useState("");
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const { status } = useSelector((state: RootState) => state.auth); // Access user state

	const handleSignup = async () => {
		const nameRegex = /^[A-Za-z]+$/; // Only alphabets
		const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // Basic email format check

		if (!firstName || !lastName || !email || !password) {
			Toast.show("Please enter all the details", {});
			return;
		}

		if (!nameRegex.test(firstName)) {
			Toast.show("First name should contain only alphabets", {
				duration: Toast.durations.SHORT,
				position: Toast.positions.BOTTOM,
			});
			return;
		}

		if (!nameRegex.test(lastName)) {
			Toast.show("Last name should contain only alphabets", {
				duration: Toast.durations.SHORT,
				position: Toast.positions.BOTTOM,
			});
			return;
		}

		if (!emailRegex.test(email)) {
			Toast.show("Please enter a valid email address", {
				duration: Toast.durations.SHORT,
				position: Toast.positions.BOTTOM,
			});
			return;
		}

		if (password.length < 6) {
			Toast.show("Password should be at least 6 characters long", {
				duration: Toast.durations.SHORT,
				position: Toast.positions.BOTTOM,
			});
			return;
		}

		try {
			const action = await dispatch(
				registerUser({ firstName, lastName, email, password })
			);

			if (registerUser.fulfilled.match(action)) {
				Toast.show("Account created successfully", {
					duration: Toast.durations.SHORT,
					position: Toast.positions.BOTTOM,
				});
				router.push("/");
			} else if (registerUser.rejected.match(action)) {
				// console.log(action.payload);
				// Access the error message from action.payload
				const errorMessage = action.payload as string;
				return Toast.show(errorMessage || "Something went wrong.", {
					duration: Toast.durations.SHORT,
					position: Toast.positions.BOTTOM,
				});
			} else {
				// Fallback for unexpected cases
				Toast.show("An unexpected error occurred.", {
					duration: Toast.durations.SHORT,
					position: Toast.positions.TOP,
					backgroundColor: "red",
					textColor: "white",
				});
			}
		} catch (error) {
			Toast.show("An unexpected error occurred.", {
				duration: Toast.durations.SHORT,
				position: Toast.positions.TOP,
				backgroundColor: "red",
				textColor: "white",
			});
		}
	};

	return (
		<SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }}>
			<View
				style={{
					paddingHorizontal: 16,
					gap: 16,
					backgroundColor: theme.colors.background,
					flex: 1,
				}}
			>
				<Pressable
					onPress={() => {
						router.push("/default");
					}}
				>
					<AntDesign name="back" size={24} color={theme.colors.primary} />
				</Pressable>
				<Text style={[theme.fonts.title, { marginTop: 16 }]}>Get started</Text>
				<Text style={theme.fonts.body}>Let's create your account</Text>

				{/* First Name */}
				<TextInput
					mode="outlined"
					placeholder="First Name"
					value={firstName}
					onChangeText={setFirstName}
					style={{
						backgroundColor: theme.colors.background,
						borderColor: theme.colors.greyTint,
					}}
					outlineStyle={{
						borderRadius: 12,
						borderColor: theme.colors.lightGreyTint,
					}}
				/>

				{/* Last Name */}
				<TextInput
					placeholder="Last Name"
					mode="outlined"
					value={lastName}
					onChangeText={setLastName}
					style={{ backgroundColor: theme.colors.background }}
					outlineStyle={{
						borderRadius: 12,
						borderColor: theme.colors.lightGreyTint,
					}}
				/>

				{/* Email */}
				<TextInput
					placeholder="Email"
					mode="outlined"
					value={email}
					onChangeText={setEmail}
					keyboardType="email-address"
					autoCapitalize="none"
					style={{ backgroundColor: theme.colors.background }}
					outlineStyle={{
						borderRadius: 12,
						borderColor: theme.colors.lightGreyTint,
					}}
				/>

				{/* Password */}
				<TextInput
					placeholder="Password"
					mode="outlined"
					secureTextEntry={!passwordVisible}
					value={password}
					onChangeText={setPassword}
					right={
						<TextInput.Icon
							icon={passwordVisible ? "eye" : "eye-off"}
							onPress={() => setPasswordVisible(!passwordVisible)}
						/>
					}
					style={{ backgroundColor: theme.colors.background }}
					outlineStyle={{
						borderRadius: 12,
						borderColor: theme.colors.lightGreyTint,
					}}
				/>

				{/* Signup Button */}
				<View
					style={{
						gap: 12,
						position: "absolute",
						bottom: 12,
						width: "100%",
						left: 16,
					}}
				>
					<Text style={[theme.fonts.body, { textAlign: "center" }]}>
						Have an account?{" "}
						<Text
							onPress={() => {
								router.push("/sign-in");
							}}
						>
							Sign In
						</Text>
					</Text>
					<Button
						loading={status === "loading"}
						onPress={handleSignup}
						text="Sign Up"
					></Button>
				</View>
			</View>
		</SafeAreaView>
	);
}
