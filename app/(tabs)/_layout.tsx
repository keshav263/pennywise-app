import FontAwesome from "@expo/vector-icons/FontAwesome";
import { router, Tabs } from "expo-router";
import AntDesign from "@expo/vector-icons/AntDesign";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { useTheme } from "@/ThemeContext";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import { lightTheme } from "@/themes";
export default function TabLayout() {
	const { theme } = useTheme();
	return (
		<Tabs
			screenOptions={{
				tabBarActiveTintColor: theme.colors.dark,
				headerShown: false,
			}}
		>
			<Tabs.Screen
				name="home"
				options={{
					title: "Home",
					tabBarIcon: ({ color }) => (
						<FontAwesome size={28} name="home" color={color} />
					),
				}}
			/>
			<Tabs.Screen
				name="stats"
				options={{
					title: "Analysis",
					tabBarIcon: ({ color }) => (
						<Ionicons name="stats-chart" size={28} color={color} />
					),
				}}
			/>
			<Tabs.Screen
				name="txn"
				options={{
					tabBarIcon: () => (
						<TouchableOpacity
							onPress={() => {
								router.push({
									pathname: "/(tabs)/txn",
									params: {
										transactionId: "", // Set a specific transactionId
										transactionType: "EXPENSE", // Set a specific transactionType
									},
								});
							}}
							style={styles.plusIconContainer}
						>
							<AntDesign name="plus" size={28} color="#fff" />
						</TouchableOpacity>
					),
					tabBarLabel: () => null,
					tabBarStyle: {
						display: "none",
					},
				}}
			/>

			<Tabs.Screen
				name="account"
				options={{
					title: "Account",
					tabBarIcon: ({ color }) => (
						<MaterialIcons name="account-balance" size={28} color={color} />
					),
				}}
			/>
			<Tabs.Screen
				name="user"
				options={{
					title: "User",
					tabBarIcon: ({ color }) => (
						<AntDesign size={28} name="user" color={color} />
					),
				}}
			/>
		</Tabs>
	);
}

const styles = StyleSheet.create({
	plusIconContainer: {
		position: "absolute",
		bottom: 10, // Adjust the height above the tab bar
		height: 60,
		width: 60,
		borderRadius: 30, // Fully rounded
		backgroundColor: lightTheme.colors.primary, // Red background: ;
		justifyContent: "center",
		alignItems: "center",
		elevation: 5, // Optional: Adds shadow to give a floating effect on Android
		shadowColor: "#000", // Shadow color for iOS
		shadowOffset: { width: 0, height: 2 }, // Shadow offset for iOS
		shadowOpacity: 0.3, // Shadow opacity for iOS
		shadowRadius: 4, // Shadow radius for iOS
	},
});
