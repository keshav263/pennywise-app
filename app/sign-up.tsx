import React, { useEffect, useState } from "react";
import {
	KeyboardAvoidingView,
	Pressable,
	View,
	ScrollView,
	Platform,
	BackHandler,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import AntDesign from "@expo/vector-icons/AntDesign";
import { useTheme } from "@/ThemeContext";
import Button from "@/components/Themed/Button";
import { TextInput, Text } from "react-native-paper";
import { Href, router } from "expo-router";
import { AppDispatch, RootState } from "@/app/store";
import { useDispatch, useSelector } from "react-redux";
import { registerUser } from "./reducers/useAuthSlice";
import Toast from "react-native-root-toast";
import { FontAwesome } from "@expo/vector-icons";

export default function Signup() {
	const { theme } = useTheme();
	const [passwordVisible, setPasswordVisible] = useState(false);
	const [firstName, setFirstName] = useState("");
	const dispatch = useDispatch<AppDispatch>();
	const [lastName, setLastName] = useState("");
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [isChecked, setIsChecked] = useState(false);
	const { status } = useSelector((state: RootState) => state.auth);

	const handleSignup = async () => {
		// Trim whitespace from input fields
		const trimmedFirstName = firstName.trim();
		const trimmedLastName = lastName.trim();
		const trimmedEmail = email.trim();
		const trimmedPassword = password.trim();

		if (!isChecked) {
			Toast.show(
				"Please agree to the Terms and Privacy Policy to continue",
				{}
			);
			return;
		}

		const nameRegex = /^[A-Za-z]+$/;
		const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

		if (
			!trimmedFirstName ||
			!trimmedLastName ||
			!trimmedEmail ||
			!trimmedPassword
		) {
			Toast.show("Please enter all the details", {});
			return;
		}

		if (!nameRegex.test(trimmedFirstName) || !nameRegex.test(trimmedLastName)) {
			Toast.show("Name should contain only alphabets", {});
			return;
		}

		if (!emailRegex.test(trimmedEmail)) {
			Toast.show("Please enter a valid email address", {});
			return;
		}

		if (trimmedPassword.length < 6) {
			Toast.show("Password should be at least 6 characters long", {});
			return;
		}

		try {
			const action = await dispatch(
				registerUser({
					firstName: trimmedFirstName,
					lastName: trimmedLastName,
					email: trimmedEmail,
					password: trimmedPassword,
				})
			);

			if (registerUser.fulfilled.match(action)) {
				Toast.show("Account created successfully", {});
				router.push("/");
			} else {
				const errorMessage = action.payload as string;
				Toast.show(errorMessage || "Something went wrong.", {});
			}
		} catch {
			Toast.show("An unexpected error occurred.", {});
		}
	};

	useEffect(() => {
		// Intercept hardware back button on Android
		const backAction = () => {
			router.push("/default");
			return true; // prevent default behavior
		};

		BackHandler.addEventListener("hardwareBackPress", backAction);

		return () => {
			BackHandler.removeEventListener("hardwareBackPress", backAction);
		};
	}, []);

	return (
		<SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }}>
			<KeyboardAvoidingView
				style={{ flex: 1 }}
				behavior={Platform.OS === "ios" ? "padding" : "height"}
				keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 10} // Adjust this offset as needed
			>
				<ScrollView contentContainerStyle={{ flexGrow: 1 }}>
					<View style={{ paddingHorizontal: 16, gap: 16, flex: 1 }}>
						<Pressable onPress={() => router.push("/default")}>
							<AntDesign name="back" size={24} color={theme.colors.primary} />
						</Pressable>
						<Text style={[theme.fonts.title, { marginTop: 16 }]}>
							Get started
						</Text>
						<Text style={theme.fonts.body}>Let's create your account</Text>

						{/* Input fields */}
						<TextInput
							placeholder="First Name"
							mode="outlined"
							value={firstName}
							onChangeText={setFirstName}
							autoCorrect={false}
							style={{ backgroundColor: theme.colors.background }}
							outlineStyle={{
								borderRadius: 12,
								borderColor: theme.colors.lightGreyTint,
							}}
						/>
						<TextInput
							placeholder="Last Name"
							mode="outlined"
							value={lastName}
							onChangeText={setLastName}
							autoCorrect={false}
							style={{ backgroundColor: theme.colors.background }}
							outlineStyle={{
								borderRadius: 12,
								borderColor: theme.colors.lightGreyTint,
							}}
						/>
						<TextInput
							placeholder="Email"
							mode="outlined"
							value={email}
							onChangeText={setEmail}
							autoCorrect={false}
							keyboardType="email-address"
							autoCapitalize="none"
							style={{ backgroundColor: theme.colors.background }}
							outlineStyle={{
								borderRadius: 12,
								borderColor: theme.colors.lightGreyTint,
							}}
						/>
						<TextInput
							placeholder="Password"
							mode="outlined"
							secureTextEntry={!passwordVisible}
							autoCorrect={false}
							autoCapitalize={"none"}
							value={password}
							onChangeText={setPassword}
							right={
								<TextInput.Icon
									icon={passwordVisible ? "eye" : "eye-off"}
									onPress={() => setPasswordVisible(!passwordVisible)}
								/>
							}
							outlineStyle={{
								borderRadius: 12,
								borderColor: theme.colors.lightGreyTint,
							}}
							style={{ backgroundColor: theme.colors.background }}
						/>

						{/* Checkbox and Policies */}
						<View
							style={{
								flexDirection: "row",
								alignItems: "center",
								marginTop: 10,
							}}
						>
							<Pressable onPress={() => setIsChecked(!isChecked)}>
								<FontAwesome
									name={isChecked ? "check-square-o" : "square-o"}
									size={24}
									color={theme.colors.primary}
								/>
							</Pressable>
							<Text
								style={{
									marginLeft: 8,
									fontSize: 14,
									color: theme.colors.darkTint,
								}}
							>
								By signing up you agree to the{" "}
								<Text
									style={{ textDecorationLine: "underline" }}
									onPress={() => router.push("/terms")}
								>
									Terms & Conditions
								</Text>{" "}
								and{" "}
								<Text
									style={{ textDecorationLine: "underline" }}
									onPress={() => router.push("/privacy-policy" as Href)}
								>
									Privacy Policy
								</Text>
							</Text>
						</View>
					</View>
				</ScrollView>

				{/* Signup Button */}
				<View style={{ paddingHorizontal: 16, paddingBottom: 12 }}>
					<Text style={[theme.fonts.body, { textAlign: "center" }]}>
						Have an account?{" "}
						<Text onPress={() => router.push("/sign-in")}>Sign In</Text>
					</Text>
					<Button
						loading={status === "loading"}
						onPress={handleSignup}
						text="Sign Up"
						disabled={!isChecked}
					/>
				</View>
			</KeyboardAvoidingView>
		</SafeAreaView>
	);
}
