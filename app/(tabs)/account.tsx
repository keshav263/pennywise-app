import {
	View,
	Text,
	TouchableOpacity,
	StyleSheet,
	FlatList,
} from "react-native";
import React, {
	useCallback,
	useEffect,
	useMemo,
	useRef,
	useState,
} from "react";
import {
	AntDesign,
	EvilIcons,
	FontAwesome,
	MaterialIcons,
} from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "@/ThemeContext";
import AccountItem from "@/components/AccountItem";
import BottomSheet, {
	BottomSheetModal,
	BottomSheetModalProvider,
	BottomSheetView,
} from "@gorhom/bottom-sheet";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import AccountSheet from "@/components/bottom-sheet/account";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../store";
import { getAllAccounts } from "../reducers/useAccountSlice";
import { ActivityIndicator, Divider } from "react-native-paper";
import { Href, router } from "expo-router";
import { formatBalance } from "../services/utils";
import SendVerifyEmail from "@/components/screens/SendVerifyEmail";
import FundsItem from "@/components/FundsItem";

export default function account() {
	const { theme } = useTheme();
	const bottomSheetModalRef = useRef<BottomSheetModal>(null);
	const { emailVerified } = useSelector((state: RootState) => state.auth);
	const { accounts, status } = useSelector((state: RootState) => state.account);
	const dispatch = useDispatch<AppDispatch>();

	// callbacks
	const handlePresentModalPress = useCallback(() => {
		bottomSheetModalRef.current?.present();
	}, []);

	if (status === "loading") {
		return (
			<SafeAreaView
				style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
			>
				<ActivityIndicator size="large" color={theme.colors.primary} />
			</SafeAreaView>
		);
	}

	if (!emailVerified) {
		return <SendVerifyEmail />;
	}

	return (
		<SafeAreaView style={{ flex: 1 }}>
			<View
				style={{
					flexDirection: "row",
					alignItems: "center",
					justifyContent: "space-between",
					paddingHorizontal: 16,
				}}
			>
				<Text style={[theme.fonts.h4Regular]}>All Accounts</Text>
				<TouchableOpacity
					style={{
						flexDirection: "row",
						alignItems: "center",
						justifyContent: "center",
						gap: 10,
					}}
					onPress={handlePresentModalPress}
				>
					<AntDesign name="plus" size={20} color="black" />
					<Text style={[theme.fonts.body]}>Add account</Text>
				</TouchableOpacity>
			</View>
			<View
				style={{
					flexDirection: "row",
					alignItems: "center",
					justifyContent: "space-between",
					marginVertical: 20,
					paddingHorizontal: 16,
				}}
			>
				<View
					style={{
						backgroundColor: theme.colors.background,
						padding: 16,
						borderRadius: 12,
						width: "48%",
						gap: 8,
					}}
				>
					<Text style={[theme.fonts.captionRegular]}>Available Balance</Text>
					<Text style={[theme.fonts.h4Regular]}>
						{formatBalance(
							accounts.reduce(
								(acc, curr) => acc + Number(curr.balance), // Convert balance to number
								0 // Initial value is 0
							)
						)}
					</Text>
				</View>
			</View>
			<View style={{ gap: 10, marginVertical: 10, paddingHorizontal: 16 }}>
				<View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
					<FontAwesome
						name="dollar"
						size={18}
						color={"#28a745"}
						style={{ width: 16 }}
					/>
					<Text style={[theme.fonts.body]}>Cash</Text>
				</View>
				<AccountItem
					name="Cash"
					balance={accounts.find((acc) => acc.name === "Cash")?.balance}
					onPress={() => {
						router.push(
							`/account/${
								accounts.find((acc) => acc.name === "Cash")?.id
							}` as Href
						);
					}}
				/>
			</View>

			{accounts.length > 1 && (
				<View style={{ paddingHorizontal: 16, marginTop: 16, gap: 6 }}>
					<View
						style={{
							flexDirection: "row",
							alignItems: "center",
							gap: 10,
							marginBottom: 10,
						}}
					>
						<MaterialIcons
							name="account-balance"
							size={18}
							color="black"
							style={{ width: 16 }}
						/>
						<Text style={[theme.fonts.body]}>Accounts</Text>
					</View>
					{accounts.map((item, index) => {
						if (item.name === "Cash") return <View key={item.id}></View>;

						return (
							<AccountItem
								onPress={() => {
									router.push(`/account/${item.id}` as Href);
								}}
								key={item.id}
								name={item.name}
								balance={parseFloat(item.balance)}
							/>
						);
					})}
				</View>
			)}

			<View
				style={{
					gap: 10,
					marginVertical: 10,
					paddingHorizontal: 16,
					marginTop: 20,
				}}
			>
				<View
					style={{
						flexDirection: "row",
						alignItems: "center",
						gap: 10,
						marginBottom: 6,
					}}
				>
					<FontAwesome name="cogs" size={18} style={{ width: 16 }} />
					<Text style={[theme.fonts.body]}>Other features</Text>
				</View>
				<FundsItem
					name="Transfer funds"
					onPress={() => {
						router.push("/account/transfer-amount");
					}}
				/>
			</View>

			<AccountSheet bottomSheetModalRef={bottomSheetModalRef} />
		</SafeAreaView>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		padding: 24,
		justifyContent: "center",
		backgroundColor: "grey",
	},
});
