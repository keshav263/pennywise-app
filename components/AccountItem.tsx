import { View, Text, TouchableOpacity } from "react-native";
import React from "react";
import { useTheme } from "@/ThemeContext";
import { EvilIcons } from "@expo/vector-icons";
import { formatBalance } from "@/app/services/utils";

interface AccountItemProps {
	name: string;
	balance: number;
	onPress?: () => void; // Added optional onPress prop for item click event handler. Default is undefined.
}

export default function AccountItem(props: AccountItemProps) {
	const { theme } = useTheme();
	return (
		<TouchableOpacity
			style={{
				flexDirection: "row",
				justifyContent: "space-between",
				alignItems: "center",
				backgroundColor: theme.colors.background,
				padding: 16,
				borderRadius: 10,
			}}
			onPress={props.onPress}
		>
			<Text style={[theme.fonts.bodyMedium]}>{props.name}</Text>
			<View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
				<Text style={[theme.fonts.bodyMedium]}>
					{formatBalance(props.balance)}
				</Text>
				<EvilIcons name="chevron-right" size={24} color="black" />
			</View>
		</TouchableOpacity>
	);
}
