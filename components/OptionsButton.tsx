import {
	View,
	Text,
	TouchableOpacity,
	StyleSheet,
	Platform,
	Linking,
} from "react-native";
import React from "react";
import {
	FontAwesome,
	FontAwesome6,
	Ionicons,
	MaterialCommunityIcons,
	MaterialIcons,
} from "@expo/vector-icons";
import { useTheme } from "@/ThemeContext";
import { Href, router } from "expo-router";
import { useDispatch } from "react-redux";
import { logout as logoutCategory } from "@/app/reducers/useCategorySlice";
import { logout as logoutAuth } from "@/app/reducers/useAuthSlice";
import { logout as logoutIncome } from "@/app/reducers/useIncomeSlice";
import { logout as logoutExpense } from "@/app/reducers/useExpenseSlice";
import { logout as logoutAccount } from "@/app/reducers/useAccountSlice";
import { logout as logoutUser } from "@/app/reducers/useUserSlice";
import { logout as logoutBudget } from "@/app/reducers/useBudgetSlice";

interface OptionData {
	title: string;
	route?: Href;
	icon: keyof typeof FontAwesome.glyphMap;
	onPress?: () => void;
}

const options: OptionData[] = [
	{
		title: "Rate App",
		icon: "star",
		onPress: () => {
			const url =
				Platform.OS === "android"
					? "market://details?id=com.arctiq.pennywise"
					: "itms-apps://itunes.apple.com/app/idyourappID";
			Linking.openURL(url).catch((err) => {
				console.error("Error opening store:", err);
			});
		},
	},
	{
		title: "Contact Us",
		icon: "info-circle",
		onPress: () => {
			Linking.openURL("mailto:arctiqlabs@gmail.com").catch((err) => {
				console.error("Error opening email:", err);
			});
		},
	},
];

export default function AllOptions() {
	const { theme } = useTheme();
	const dispatch = useDispatch();

	const handlePress = (route: Href) => {
		router.push(route);
	};

	const handleLogout = () => {
		dispatch(logoutAuth());
		dispatch(logoutCategory());
		dispatch(logoutIncome());
		dispatch(logoutExpense());
		dispatch(logoutAccount());
		dispatch(logoutUser());
		dispatch(logoutBudget());

		router.replace("/sign-in");
	};

	return (
		<View>
			{options.map((option) => (
				<TouchableOpacity
					key={option.title}
					onPress={() => {
						option.route ? handlePress(option.route) : option.onPress?.();
					}}
					style={styles.optionButton}
				>
					<FontAwesome
						name={option.icon}
						size={24}
						style={{ width: 28, textAlign: "center" }}
						color={theme.colors.dark}
					/>
					<Text style={[theme.fonts.body, { color: theme.colors.text }]}>
						{option.title}
					</Text>
				</TouchableOpacity>
			))}
			<TouchableOpacity
				onPress={() => {
					router.push("/recurring-transactions" as Href);
				}}
				style={styles.optionButton}
			>
				<FontAwesome
					name={"spinner"}
					size={24}
					style={{
						width: 28,
						textAlign: "center",
					}}
					color={theme.colors.dark}
				/>
				<Text style={[theme.fonts.body, { color: theme.colors.text }]}>
					Set recurring transactions
				</Text>
			</TouchableOpacity>
			<TouchableOpacity
				onPress={() => {
					router.push("/account/transfer-amount");
				}}
				style={styles.optionButton}
			>
				<MaterialCommunityIcons
					name={"bank-transfer"}
					size={24}
					style={{
						width: 28,
						textAlign: "center",
					}}
					color={theme.colors.dark}
				/>
				<Text style={[theme.fonts.body, { color: theme.colors.text }]}>
					Transfer funds
				</Text>
			</TouchableOpacity>
			<TouchableOpacity
				onPress={() => {
					router.push("/bulk-transactions" as Href);
				}}
				style={styles.optionButton}
			>
				<FontAwesome6
					name={"boxes-stacked"}
					size={24}
					style={{
						width: 28,
						textAlign: "center",
					}}
					color={theme.colors.dark}
				/>
				<Text style={[theme.fonts.body, { color: theme.colors.text }]}>
					Create bulk transactions
				</Text>
			</TouchableOpacity>
			<TouchableOpacity
				onPress={() => {
					router.push("/user/currency" as Href);
				}}
				style={styles.optionButton}
			>
				<MaterialIcons
					name={"currency-exchange"}
					size={24}
					style={{
						width: 28,
						textAlign: "center",
					}}
					color={theme.colors.dark}
				/>
				<Text style={[theme.fonts.body, { color: theme.colors.text }]}>
					Currency
				</Text>
			</TouchableOpacity>
			<TouchableOpacity
				key="logout"
				onPress={handleLogout}
				style={styles.optionButton}
			>
				<FontAwesome
					name={"sign-out"}
					size={24}
					style={{ width: 28, textAlign: "center" }}
					color={theme.colors.dark}
				/>
				<Text style={[theme.fonts.body, { color: theme.colors.text }]}>
					Log out
				</Text>
			</TouchableOpacity>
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
		// backgroundColor: "red",
	},
});
