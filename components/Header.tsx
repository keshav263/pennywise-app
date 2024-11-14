import { View, Text, ActivityIndicator } from "react-native";
import React from "react";
import { AntDesign } from "@expo/vector-icons";
import { router } from "expo-router";
import { useTheme } from "@/ThemeContext";

interface data {
	route?: string | null;
	text: string;
	rightIcon?: string;
	rightLoading?: boolean;
	extremeRightIcon?: string;
	onPress?: () => void;
	onPressExtremeRight?: () => void;
	extremeRightLoading?: boolean;
}

export default function Header(props: data) {
	const { theme } = useTheme();

	return (
		<View
			style={{
				flexDirection: "row",
				alignItems: "center",
				justifyContent: "space-between",
			}}
		>
			<View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
				<AntDesign
					onPress={() => {
						if (props.route) {
							router.replace(props.route);
						} else {
							router.back();
						}
					}}
					name="arrowleft"
					size={24}
					color="black"
				/>
				<Text
					style={[theme.fonts.subtitleMedium, { color: theme.colors.dark }]}
				>
					{props.text}
				</Text>
			</View>
			<View style={{ flexDirection: "row", alignItems: "center", gap: 20 }}>
				{props.rightLoading ? (
					<ActivityIndicator size="small" color={theme.colors.primary} />
				) : (
					props.rightIcon && (
						<AntDesign
							onPress={props.onPress}
							name={props.rightIcon}
							size={24}
							color="black"
						/>
					)
				)}
				{props.extremeRightLoading ? (
					<ActivityIndicator size="small" color={theme.colors.primary} />
				) : (
					props.extremeRightIcon && (
						<AntDesign
							onPress={props.onPressExtremeRight}
							name={props.extremeRightIcon}
							size={24}
							color="black"
						/>
					)
				)}
			</View>
		</View>
	);
}
