import { View, Text, Alert } from "react-native";
import React, { useEffect, useRef, useState } from "react";
import Header from "@/components/Header";
import { router, useLocalSearchParams } from "expo-router";
import { useTheme } from "@/ThemeContext";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/app/store";
import { AccountData, deleteAccount } from "@/app/reducers/useAccountSlice";
import { SafeAreaView } from "react-native-safe-area-context";
import AccountSheet from "@/components/bottom-sheet/account";
import { BottomSheetModal } from "@gorhom/bottom-sheet";
export default function index() {
	const { accountId } = useLocalSearchParams();
	const { theme } = useTheme();
	const { accounts } = useSelector((state: RootState) => state.account);
	const bottomSheetModalRef = useRef<BottomSheetModal>(null);
	const dispatch = useDispatch<AppDispatch>();
	const [data, setData] = useState<AccountData>({
		id: "",
		balance: "",
		linkedPaymentModes: [],
		name: "",
	});

	useEffect(() => {
		if (accountId) {
			if (accounts.length === 0 || accountId === "add") {
				console.log("Accounts are not yet loaded.");
				return;
			}

			const category = accounts.find(
				(c: AccountData) => c.id.toString() === accountId
			);
			setData({
				id: category?.id || "",
				balance: category?.balance || "",
				linkedPaymentModes: category?.linkedPaymentModes || [],
				name: category?.name || "",
			});
		}
	}, [accountId, accounts]);

	const handleDelete = async () => {
		try {
			const action = await dispatch(deleteAccount({ id: data.id }));

			if (deleteAccount.fulfilled.match(action)) {
				router.replace("/user");
			} else {
				Alert.alert("Error", "Failed to delete account");
			}
		} catch (error) {
			Alert.alert("Error", "Failed to delete account");
		}
	};

	return (
		<SafeAreaView style={{ paddingHorizontal: 16, height: "100%" }}>
			<Header
				text={data.name}
				rightIcon="edit"
				onPress={() => {
					bottomSheetModalRef.current?.present();
				}}
				extremeRightIcon="delete"
				onPressExtremeRight={() => {
					handleDelete();
				}}
			/>
			<View style={{ marginTop: 30, gap: 8 }}>
				<Text style={theme.fonts.captionMedium}>Available Balance</Text>
				<Text style={theme.fonts.smallTitleRegular}>{data.balance}</Text>
				<Text style={theme.fonts.tinyRegular}>
					Incorrect balance?{" "}
					<Text
						style={[theme.fonts.tinyMedium, { color: theme.colors.primary }]}
					>
						Edit
					</Text>{" "}
				</Text>
			</View>
			<AccountSheet id={data.id} bottomSheetModalRef={bottomSheetModalRef} />
		</SafeAreaView>
	);
}
