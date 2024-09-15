import { View, Text, StyleSheet, FlatList } from "react-native";
import React from "react";
import { BottomSheetModal, BottomSheetView } from "@gorhom/bottom-sheet";
import { AntDesign, MaterialIcons } from "@expo/vector-icons";
import { Divider, RadioButton, TextInput } from "react-native-paper";
import { useTheme } from "@/ThemeContext";
import Button from "../Themed/Button";
import {
	TransactionData,
	TransactionPopulatedData,
} from "@/app/reducers/useExpenseSlice";
import { useSelector } from "react-redux";
import { RootState } from "@/app/store";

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

	const handleAccountChange = (accountId: string) => {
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
			snapPoints={["30%"]}
			ref={paymentModeRef}
			index={0}
			enableOverDrag={true}
			backdropComponent={null}
		>
			<BottomSheetView style={{ padding: 16 }}>
				<View style={{ gap: 16 }}>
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
					<View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
						<MaterialIcons name="account-balance" size={24} color={"blue"} />
						<Text style={[theme.fonts.bodyMedium]}>Bank Accounts</Text>
					</View>
					<View
						style={{
							backgroundColor: theme.colors.lightBackground,
							borderRadius: 8,
						}}
					>
						<RadioButton.Group
							onValueChange={handleAccountChange}
							value={data.account.id} // The ID of the selected account
						>
							<FlatList
								data={accounts}
								ItemSeparatorComponent={Divider}
								renderItem={({ item }) => {
									return (
										<View
											key={item.id}
											style={{
												flexDirection: "row",
												alignItems: "center",
												gap: 12,
												paddingVertical: 6,
											}}
										>
											<RadioButton value={item.id} />
											<Text style={[theme.fonts.subtitleMedium]}>
												{item.name}
											</Text>
										</View>
									);
								}}
							/>
						</RadioButton.Group>
					</View>
				</View>
			</BottomSheetView>
		</BottomSheetModal>
	);
}
