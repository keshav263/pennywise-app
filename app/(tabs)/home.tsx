import { View, Text, Image, ImageBackground } from "react-native";
import React from "react";
import { useSelector } from "react-redux";
import { RootState } from "@/app/store";
import { useTheme } from "@/ThemeContext";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import HomeCoverButton from "@/components/HomeCoverButton";
import { Href, router } from "expo-router";

export default function Home() {
	const { theme } = useTheme();
	// Extracting the name from the Redux store
	const { firstName } = useSelector((state: RootState) => state.auth);

	return (
		<ImageBackground
			source={require("@/assets/images/index-cover.jpg")}
			style={{ flex: 1 }}
			resizeMode="cover"
		>
			<SafeAreaView>
				<View style={{ paddingHorizontal: 16 }}>
					<View
						style={{
							flexDirection: "row",
							justifyContent: "space-between",
							alignItems: "center",
						}}
					>
						<View
							style={{ flexDirection: "row", gap: 12, alignItems: "center" }}
						>
							<Image
								style={{ height: 50, width: 50, borderRadius: 16 }}
								source={{
									uri: "https://xsgames.co/randomusers/avatar.php?g=female",
								}}
							/>
							<View style={{ gap: 2 }}>
								<Text style={[theme.fonts.subtitle, { color: "#fff" }]}>
									Lukas
								</Text>
								<Text style={[theme.fonts.body, { color: "#fff" }]}>*0456</Text>
							</View>
						</View>
						<View
							style={{
								height: 50,
								width: 50,
								borderRadius: 16,
								alignItems: "center",
								justifyContent: "center",
								backgroundColor: "rgba(255, 255, 255,0.1)",
								borderWidth: 0.4,
								borderColor: "rgba(255, 255, 255,0.5)",
							}}
						>
							<Ionicons name="notifications" size={24} color="white" />
						</View>
					</View>

					<View style={{ marginTop: "20%" }}>
						<Text
							style={[
								theme.fonts.subtitle,
								{ color: "rgba(243, 245, 247,0.8)" },
							]}
						>
							Balance
						</Text>
						<Text style={[theme.fonts.bigTitleMedium, { color: "#fff" }]}>
							₹ 12,824
						</Text>
					</View>
					<View
						style={{
							marginTop: 40,
							flexDirection: "row",
							justifyContent: "space-between",
						}}
					>
						<HomeCoverButton
							title="Expenses"
							onPress={() => {
								router.push("/expenses" as Href);
							}}
						/>
						<HomeCoverButton title="Incomes" />
						<HomeCoverButton title="Budgets" />
						<HomeCoverButton title="More" />
					</View>
				</View>
				<View
					style={{
						backgroundColor: theme.colors.background,
						marginTop: 40,
						paddingHorizontal: 16,
						paddingVertical: 36,
						width: "100%",
						height: "100%",
						borderTopLeftRadius: 30,
						borderTopRightRadius: 30,
					}}
				>
					<Text
						style={[theme.fonts.smallTitleMedium, { color: theme.colors.dark }]}
					>
						Expenses
					</Text>
				</View>
			</SafeAreaView>
		</ImageBackground>
	);
}
