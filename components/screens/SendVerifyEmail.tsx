import { View, Text, Alert } from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "@/ThemeContext";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/app/store";
import { sendVerifyEmail } from "@/app/reducers/useAuthSlice";
import Toast from "react-native-root-toast";
import Button from "../Themed/Button";

export default function SendVerifyEmail() {
	const dispatch = useDispatch<AppDispatch>();
	const { status } = useSelector((state: RootState) => state.auth);
	const { theme } = useTheme();

	const handleSendEmail = async () => {
		try {
			const action = await dispatch(sendVerifyEmail());

			if (sendVerifyEmail.fulfilled.match(action)) {
				Toast.show("Email sent successfully", {
					duration: Toast.durations.SHORT,
					position: Toast.positions.BOTTOM,
				});
			} else {
				Alert.alert("Error", "Something went wrong");
			}
		} catch (error) {
			Alert.alert("Error", "Something went wrong");
		}
	};

	return (
		<SafeAreaView
			style={{
				flex: 1,
				justifyContent: "center",
				alignItems: "center",
				backgroundColor: "#fff",
			}}
		>
			<Text
				style={[
					theme.fonts.subtitle,
					{ color: theme.colors.primary, textAlign: "center", padding: 20 },
				]}
			>
				Please verify your email address to access all features. Don't forget to
				check your spam!
			</Text>
			<Text
				style={[
					theme.fonts.subtitle,
					{
						color: theme.colors.primary,
						textAlign: "center",
						paddingBottom: 20,
					},
				]}
			>
				Already verified? Restart the app
			</Text>
			<Button
				text="Verify now"
				onPress={handleSendEmail}
				loading={status === "loading"}
			></Button>
		</SafeAreaView>
	);
}
