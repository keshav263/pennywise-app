import { Platform, View, Text, StyleSheet } from "react-native";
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
import { FlatList } from "react-native-gesture-handler";

interface AccountBottomSheetProps {
	accountRef: React.RefObject<BottomSheetModal>;
	onPress: (accountId: number) => void;
}

export default function AccountToggle({
	accountRef,
	onPress,
}: AccountBottomSheetProps) {
	const { theme } = useTheme();
	const { accounts } = useSelector((state: RootState) => state.account);

	const handleAccountChange = (accountId: number) => {
		const selectedAccount = accounts.find(
			(account) => account.id === accountId
		);
		if (selectedAccount) {
			accountRef.current?.dismiss();
			onPress(accountId);
		}
	};

	return (
		<BottomSheetModal
			snapPoints={["50%"]}
			ref={accountRef}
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
						<Text style={[theme.fonts.subtitle]}>
							Which account do you want to use?
						</Text>
						<AntDesign
							onPress={() => accountRef.current?.close()}
							name="close"
							size={20}
							color="black"
						/>
					</View>

					<FlatList
						data={accounts}
						ItemSeparatorComponent={Divider}
						style={{ marginTop: 8 }}
						renderItem={({ item }) =>
							item.name !== "Cash" && (
								<RadioButton
									// selected={data.account.id === item.id}
									onPress={() => handleAccountChange(item.id)}
									label={item.name}
								/>
							)
						}
					/>
				</View>
			</BottomSheetView>
		</BottomSheetModal>
	);
}
