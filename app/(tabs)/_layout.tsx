import FontAwesome from "@expo/vector-icons/FontAwesome";
import { Tabs } from "expo-router";
import AntDesign from "@expo/vector-icons/AntDesign";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { useTheme } from "@/ThemeContext";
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
