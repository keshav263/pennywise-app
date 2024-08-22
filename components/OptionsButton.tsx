import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import React from "react";
import { FontAwesome } from "@expo/vector-icons";
import { useTheme } from "@/ThemeContext";
import { Href, router } from "expo-router";

interface OptionData {
	title: string;
	route: Href; // Using Href type for routes
	icon: keyof typeof FontAwesome.glyphMap; // FontAwesome icon name
}

const options: OptionData[] = [
	{ title: "Settings", route: "/settings" as Href, icon: "cogs" },
	{ title: "Invite a Friend", route: "/invite" as Href, icon: "user-plus" },
	{ title: "Rate App", route: "/rate" as Href, icon: "star" },
	{ title: "FAQs", route: "/faqs" as Href, icon: "question-circle" },
	{ title: "About App", route: "/about" as Href, icon: "info-circle" },
];

export default function AllOptions() {
	const { theme } = useTheme();

	const handlePress = (route: Href) => {
		router.push(route);
	};

	return (
		<View>
			{options.map((option) => (
				<TouchableOpacity
					key={option.route as string} // Use route as the unique key
					onPress={() => handlePress(option.route)}
					style={styles.optionButton}
				>
					<FontAwesome
						name={option.icon}
						size={24}
						style={{ width: 28 }}
						color={theme.colors.dark}
					/>
					<Text style={[theme.fonts.body, { color: theme.colors.text }]}>
						{option.title}
					</Text>
				</TouchableOpacity>
			))}
		</View>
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
	},
});
