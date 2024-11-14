import React, { useEffect, useState } from "react";
import {
	Pressable,
	View,
	KeyboardAvoidingView,
	Platform,
	ScrollView,
	BackHandler,
} from "react-native";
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
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [passwordVisible, setPasswordVisible] = useState(false);
	const dispatch = useDispatch<AppDispatch>();
	const { status } = useSelector((state: RootState) => state.auth);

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

	const showToast = (message: string, options = {}) => {
		Toast.show(message, {
			duration: Toast.durations.SHORT,
			position: Toast.positions.BOTTOM,
			backgroundColor: "red",
			textColor: "white",
			...options,
		});
	};

	const validateInputs = () => {
		// Trim whitespace from input fields
		const trimmedEmail = email.trim();
		const trimmedPassword = password.trim();

		if (!trimmedEmail || !trimmedPassword) {
			showToast("Please enter both email and password.");
			return false;
		}
		if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
			showToast("Please enter a valid email address.");
			return false;
		}
		return true;
	};

	const handleSignin = async () => {
		if (!validateInputs()) return;

		try {
			// Use trimmed values for dispatching
			const action = await dispatch(
				loginUser({ email: email.trim(), password: password.trim() })
			);
			if (loginUser.fulfilled.match(action)) {
				showToast("Account logged in successfully", {
					backgroundColor: "green",
				});
				router.push("/home");
			} else {
				showToast((action.payload as string) || "Something went wrong.");
			}
		} catch {
			showToast("An unexpected error occurred.");
		}
	};

	return (
		<SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }}>
			<KeyboardAvoidingView
				style={{ flex: 1 }}
				behavior={Platform.OS === "ios" ? "padding" : "height"}
			>
				<ScrollView contentContainerStyle={{ flexGrow: 1 }}>
					<View
						style={{
							paddingHorizontal: 16,
							gap: 16,
							backgroundColor: theme.colors.background,
							flex: 1,
						}}
					>
						<Pressable onPress={() => router.replace("/default")}>
							<AntDesign name="back" size={24} color={theme.colors.primary} />
						</Pressable>

						<Text style={[theme.fonts.title, { marginTop: 16 }]}>
							Welcome back!
						</Text>
						<Text style={theme.fonts.body}>Sign in to continue</Text>

						{/* Email Input */}
						<TextInput
							placeholder="Email"
							mode="outlined"
							value={email}
							onChangeText={setEmail}
							keyboardType="email-address"
							autoCapitalize="none"
							autoCorrect={false}
							style={{ backgroundColor: theme.colors.background }}
							outlineStyle={{
								borderRadius: 12,
								borderColor: theme.colors.lightGreyTint,
							}}
						/>

						{/* Password Input */}
						<TextInput
							placeholder="Password"
							mode="outlined"
							value={password}
							secureTextEntry={!passwordVisible}
							onChangeText={setPassword}
							autoCapitalize="none"
							autoCorrect={false}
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

						{/* Sign In Section */}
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
								<Text onPress={() => router.push("/sign-up")}>Sign Up</Text>
							</Text>
							<Button
								loading={status === "loading"}
								onPress={handleSignin}
								text="Sign In"
							/>
						</View>
					</View>
				</ScrollView>
			</KeyboardAvoidingView>
		</SafeAreaView>
	);
}
