import { Platform, View, Text, FlatList, StyleSheet } from "react-native";
import React from "react";
import { BottomSheetModal, BottomSheetView } from "@gorhom/bottom-sheet";
import { AntDesign, FontAwesome, MaterialIcons } from "@expo/vector-icons";
import { Divider } from "react-native-paper";
import { useTheme } from "@/ThemeContext";
import Button from "../Themed/Button";
import { TransactionPopulatedData } from "@/app/reducers/useExpenseSlice";
import { useSelector } from "react-redux";
import { RootState } from "@/app/store";
import RadioButton from "../RadioButton";

interface PaymentModeBottomSheetProps {
	paymentModeRef: React.RefObject<BottomSheetModal>;
	setData: (data: TransactionPopulatedData) => void;
	data: TransactionPopulatedData;
}

export default function PaymentMode({
	paymentModeRef,
	data,
	setData,
}: PaymentModeBottomSheetProps) {
	const { theme } = useTheme();
	const { accounts } = useSelector((state: RootState) => state.account);

	const handleAccountChange = (accountId: number) => {
		const selectedAccount = accounts.find(
			(account) => account.id === accountId
		);
		if (selectedAccount) {
			setData({
				...data,
				account: selectedAccount,
			});
			paymentModeRef.current?.dismiss();
		}
	};

	return (
		<BottomSheetModal
			snapPoints={["50%"]}
			ref={paymentModeRef}
			index={0}
			enableOverDrag={true}
			backdropComponent={null}
		>
			<BottomSheetView style={{ padding: 16 }}>
				<View style={{ gap: 8 }}>
					<View
						style={{
							flexDirection: "row",
							alignItems: "center",
							justifyContent: "space-between",
						}}
					>
						<Text style={[theme.fonts.subtitle]}>Select Payment Mode</Text>
						<AntDesign
							onPress={() => paymentModeRef.current?.close()}
							name="close"
							size={20}
							color="black"
						/>
					</View>

					{/* Cash Option */}
					<View style={{ gap: 16, marginTop: 8 }}>
						<View
							style={{ flexDirection: "row", alignItems: "center", gap: 12 }}
						>
							<FontAwesome
								name="dollar"
								size={24}
								color={"#28a745"}
								style={{ width: 24 }}
							/>
							<Text style={[theme.fonts.bodyMedium]}>Cash</Text>
						</View>
						<RadioButton
							selected={data.account.name === "Cash"}
							onPress={() =>
								handleAccountChange(
									accounts.find((acc) => acc.name === "Cash")?.id!
								)
							}
							label="Cash"
						/>
					</View>

					{/* Bank Accounts */}
					<View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
						<MaterialIcons
							name="account-balance"
							size={24}
							color={"blue"}
							style={{ width: 24 }}
						/>
						<Text style={[theme.fonts.bodyMedium]}>Bank Accounts</Text>
					</View>
					<View
						style={{
							backgroundColor: theme.colors.lightBackground,
							borderRadius: 8,
						}}
					>
						<FlatList
							data={accounts.length > 1}
							ItemSeparatorComponent={Divider}
							renderItem={({ item }) =>
								accounts.find((acc) => acc.name !== "Cash") && (
									<RadioButton
										selected={data.account.id === item.id}
										onPress={() => handleAccountChange(item.id)}
										label={item.name}
									/>
								)
							}
						/>
					</View>
				</View>
			</BottomSheetView>
		</BottomSheetModal>
	);
}
