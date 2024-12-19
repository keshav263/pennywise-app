import {
	View,
	Text,
	Image,
	TouchableOpacity,
	StyleSheet,
	ScrollView,
} from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "@/ThemeContext";
import { FontAwesome, Ionicons } from "@expo/vector-icons";
import FeatureItem from "@/components/FeatureItem";
import { Divider } from "react-native-paper";
import AllOptions from "@/components/OptionsButton";
import { useSelector } from "react-redux";
import { RootState } from "../store";
import { Href, router } from "expo-router";
import ProfileAd from "@/components/advertisements/ProfileAd";

export default function user() {
	const { theme } = useTheme();

	const { firstName, lastName, displayPicture } = useSelector(
		(state: RootState) => state.auth
	);

	const { emailVerified } = useSelector((state: RootState) => state.auth);

	return (
		<SafeAreaView>
			<ScrollView showsVerticalScrollIndicator={false}>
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
									uri:
										displayPicture ||
										"https://www.gravatar.com/avatar/?d=identicon",
								}}
							/>
							<View style={{ gap: 2 }}>
								<Text
									style={[theme.fonts.subtitle, { color: theme.colors.dark }]}
								>
									{firstName}
								</Text>
								<Text style={[theme.fonts.body, { color: theme.colors.dark }]}>
									{lastName}
								</Text>
							</View>
						</View>
						<TouchableOpacity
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
							onPress={() => {
								router.push("/user/edit-user" as Href);
							}}
						>
							<Ionicons name="pencil" size={24} color="black" />
						</TouchableOpacity>
					</View>
				</View>
				<Divider style={{ marginVertical: 24 }} />

				<Text
					style={[
						theme.fonts.bodyMedium,
						{
							paddingHorizontal: 16,
							marginBottom: 16,
							color: theme.colors.dark,
						},
					]}
				>
					Features
				</Text>
				<View
					style={{
						paddingHorizontal: 16,
						flexWrap: "wrap",
						flexDirection: "row",
						gap: 10,
					}}
				>
					{!emailVerified ? (
						<Text
							style={[
								theme.fonts.subtitle,
								{
									color: theme.colors.primary,
									textAlign: "center",
									padding: 20,
								},
							]}
						>
							Please verify your email address to access all features.
						</Text>
					) : (
						<>
							<FeatureItem
								title="Incomes"
								route={{ pathname: "/incomes" }}
								icon="dollar" // Example FontAwesome icon name
								iconColor="green" // Example color
							/>

							<FeatureItem
								title="Expenses"
								route={{ pathname: "/expenses" }}
								icon="credit-card"
								iconColor="red"
							/>

							<FeatureItem
								title="Budgets"
								route={{ pathname: "/budgets" }}
								icon="pie-chart"
								iconColor="blue"
							/>

							<FeatureItem
								title="Categories"
								route={{ pathname: "/user/categories" }}
								icon="tags"
								iconColor="purple"
							/>
						</>
					)}
				</View>

				<Divider style={{ marginVertical: 24, marginBottom: 12 }} />
				<ProfileAd />
				<Text
					style={[
						theme.fonts.bodyMedium,
						{
							paddingHorizontal: 16,

							marginBottom: 16,
							color: theme.colors.dark,
						},
					]}
				>
					More options
				</Text>
				<View
					style={{
						paddingHorizontal: 8,
						gap: 10,
					}}
				>
					<AllOptions />
				</View>
			</ScrollView>
		</SafeAreaView>
	);
}

const styles = StyleSheet.create({
	optionButton: {
		flexDirection: "row",
		alignItems: "center",
		padding: 12,
		borderRadius: 8,
		marginBottom: 8,
		gap: 12,
		backgroundColor: "red",
	},
});
