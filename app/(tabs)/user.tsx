import { View, Text, Image } from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "@/ThemeContext";
import { Ionicons } from "@expo/vector-icons";
import FeatureItem from "@/components/FeatureItem";
import { Divider } from "react-native-paper";
import AllOptions from "@/components/OptionsButton";

export default function user() {
	const { theme } = useTheme();
	return (
		<SafeAreaView>
			<View style={{ paddingHorizontal: 16 }}>
				<View
					style={{
						flexDirection: "row",
						justifyContent: "space-between",
						alignItems: "center",
					}}
				>
					<View style={{ flexDirection: "row", gap: 12, alignItems: "center" }}>
						<Image
							style={{ height: 50, width: 50, borderRadius: 16 }}
							source={{
								uri: "https://xsgames.co/randomusers/avatar.php?g=female",
							}}
						/>
						<View style={{ gap: 2 }}>
							<Text
								style={[theme.fonts.subtitle, { color: theme.colors.dark }]}
							>
								Lukas
							</Text>
							<Text style={[theme.fonts.body, { color: theme.colors.dark }]}>
								*0456
							</Text>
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
			</View>
			<Divider style={{ marginVertical: 24 }} />
			<Text
				style={[
					theme.fonts.bodyMedium,
					{ paddingHorizontal: 16, marginBottom: 16, color: theme.colors.dark },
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
				More options
			</Text>
			<View
				style={{
					paddingHorizontal: 16,
					gap: 10,
				}}
			>
				<AllOptions />
			</View>
		</SafeAreaView>
	);
}
