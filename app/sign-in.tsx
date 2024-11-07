import React, { useState } from "react";
import { Pressable, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import AntDesign from "@expo/vector-icons/AntDesign";
import { useTheme } from "@/ThemeContext";
import Button from "@/components/Themed/Button";
import { TextInput, Text } from "react-native-paper";
import { router } from "expo-router";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "./store";
import { loginUser } from "./reducers/useAuthSlice";
import Toast from "react-native-root-toast";

export default function Signin() {
	const { theme } = useTheme();
	const [passwordVisible, setPasswordVisible] = useState(false);
	const [email, setEmail] = useState("chhapariakeshav@gmail.com");
	const [password, setPassword] = useState("breath.263");
	const dispatch = useDispatch<AppDispatch>();
	const { status } = useSelector((state: RootState) => state.auth);

	const handleSignin = async () => {
		// Basic validation
		if (!email || !password) {
			Toast.show("Please enter both email and password.", {
				duration: Toast.durations.SHORT,
				position: Toast.positions.BOTTOM,
				backgroundColor: "red",
				textColor: "white",
			});
			return;
		}

		const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // Basic email format check

		if (!emailRegex.test(email)) {
			Toast.show("Please enter a valid email address", {
				duration: Toast.durations.SHORT,
				position: Toast.positions.BOTTOM,
			});
			return;
		}

		try {
			const action = await dispatch(
				loginUser({ email: email, password: password })
			);
			if (loginUser.fulfilled.match(action)) {
				Toast.show("Account logged in successfully", {
					duration: Toast.durations.SHORT,
					position: Toast.positions.BOTTOM,
				});
				router.push("/home");
			} else if (loginUser.rejected.match(action)) {
				// Access the error message from action.payload
				const errorMessage = action.payload as string;
				Toast.show(errorMessage || "Something went wrong.", {
					duration: Toast.durations.SHORT,
					position: Toast.positions.BOTTOM,
				});
			} else {
				// Fallback for unexpected cases
				Toast.show("An unexpected error occurred.", {
					duration: Toast.durations.SHORT,
					position: Toast.positions.BOTTOM,
				});
			}
		} catch (error) {
			// console.log(error);
			Toast.show("An unexpected error occurred.", {
				duration: Toast.durations.SHORT,
				position: Toast.positions.BOTTOM,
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
						router.replace("/default");
					}}
				>
					<AntDesign name="back" size={24} color={theme.colors.primary} />
				</Pressable>
				<Text style={[theme.fonts.title, { marginTop: 16 }]}>
					Welcome back!
				</Text>
				<Text style={theme.fonts.body}>Sign in to continue</Text>

				{/* Email */}
				<TextInput
					placeholder="Email"
					mode="outlined"
					value={email}
					onChangeText={setEmail}
					keyboardType="email-address"
					autoCapitalize="none"
					autoCorrect={false}
					style={{
						backgroundColor: theme.colors.background,
					}}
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
					autoCapitalize={"none"}
					autoCorrect={false}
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
						Don't have an account?{" "}
						<Text
							onPress={() => {
								router.push("/sign-up");
							}}
						>
							Sign Up
						</Text>
					</Text>
					<Button
						loading={status === "loading"}
						onPress={handleSignin}
						text="Sign In"
					></Button>
				</View>
			</View>
		</SafeAreaView>
	);
}
