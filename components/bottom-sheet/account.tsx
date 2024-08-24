import { View, Text, TouchableOpacity, Alert } from "react-native";
import React, { useEffect, useRef, useState } from "react";
import { BottomSheetModal, BottomSheetView } from "@gorhom/bottom-sheet";
import {
	AntDesign,
	Feather,
	FontAwesome,
	MaterialCommunityIcons,
} from "@expo/vector-icons";
import { useTheme } from "@/ThemeContext";
import { TextInput } from "react-native-paper";
import {
	AccountData,
	createAccount,
	editAccount,
} from "@/app/reducers/useAccountSlice";
import PaymentModeBottomSheet from "./paymentMode";
import Button from "../Themed/Button";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/app/store";
import { router } from "expo-router";

interface BottomSheetProps {
	bottomSheetModalRef: React.RefObject<BottomSheetModal>;
	id: string;
}

export default function Account(props: BottomSheetProps) {
	const { theme } = useTheme();

	const dispatch = useDispatch<AppDispatch>();

	const [data, setData] = useState<AccountData>({
		id: "",
		name: "",
		balance: "",
		linkedPaymentModes: [],
	});

	const paymentModeRef = useRef<BottomSheetModal>(null);
	const { accounts } = useSelector((state: RootState) => state.account);

	const handleSavePaymentMode = (paymentMode: string) => {
		setData({
			...data,
			linkedPaymentModes: [...data.linkedPaymentModes, paymentMode],
		});
	};

	const handleSave = async () => {
		console.log({ data });
		if (data.id) {
			// Editing an existing category
			const action = await dispatch(
				editAccount({
					id: data.id,
					name: data.name,
					balance: data.balance,
					linkedPaymentModes: data.linkedPaymentModes,
				})
			);
			if (editAccount.fulfilled.match(action)) {
				Alert.alert("Success", "Account edited successfully");
				router.replace("/user");
			} else if (editAccount.rejected.match(action)) {
				const errorMessage = action.payload as string;
				Alert.alert("Error", errorMessage || "Something went wrong.");
			} else {
				Alert.alert("Error", "An unexpected error occurred.");
			}
		} else {
			const action = await dispatch(
				createAccount({
					name: data.name,
					balance: data.balance,
					linkedPaymentModes: data.linkedPaymentModes,
				})
			);
			if (createAccount.fulfilled.match(action)) {
				Alert.alert("Success", "Account added successfully");
				router.replace("/user");
			} else if (createAccount.rejected.match(action)) {
				const errorMessage = action.payload as string;
				Alert.alert("Error", errorMessage || "Something went wrong.");
			} else {
				Alert.alert("Error", "An unexpected error occurred.");
			}
		}
	};

	useEffect(() => {
		console.log(props.id);
		console.log(accounts.length);
		if (props.id) {
			if (accounts.length === 0) {
				console.log("Accounts are not yet loaded.");
				return;
			}

			const account = accounts.find(
				(c: AccountData) => c.id.toString() === props.id.toString()
			);
			setData({
				id: account?.id || "",
				name: account?.name || "",
				balance: account?.balance || "",
				linkedPaymentModes: account?.linkedPaymentModes || [],
			});
		}
	}, [props.id, accounts]);
	return (
		<>
			<BottomSheetModal
				ref={props.bottomSheetModalRef}
				index={1}
				snapPoints={["25%", "75%"]}
			>
				<BottomSheetView style={{ flex: 1, padding: 16 }}>
					<View
						style={{
							flexDirection: "row",
							alignItems: "center",
							justifyContent: "space-between",
						}}
					>
						<Text style={[theme.fonts.subtitle]}>
							{props.id ? "Edit" : "Add"} account
						</Text>
						<AntDesign name="close" size={24} color="black" />
					</View>
					<View style={{ marginTop: 12, gap: 12 }}>
						<View
							style={{
								flexDirection: "row",
								alignItems: "center",
							}}
						>
							<View style={{ alignItems: "center", width: "10%" }}>
								<FontAwesome name="user" size={24} />
							</View>
							<TextInput
								mode="flat"
								placeholder="Name"
								value={data.name}
								onChangeText={(name) => setData({ ...data, name })}
								style={{
									backgroundColor: "transparent",
									borderBottomWidth: 0,
									width: "100%",
								}}
								contentStyle={{
									fontSize: 24,
								}}
								underlineColor="transparent"
								activeUnderlineColor="transparent"
								selectionColor={theme.colors.primary}
							/>
						</View>
						<View
							style={{
								flexDirection: "row",
								alignItems: "center",
							}}
						>
							<View style={{ alignItems: "center", width: "10%" }}>
								<MaterialCommunityIcons name="currency-inr" size={24} />
							</View>
							<TextInput
								mode="flat"
								label={"Current Balance"}
								placeholder="0"
								value={data.balance.toString()}
								onChangeText={(balance) => setData({ ...data, balance })}
								style={{
									backgroundColor: "transparent",
									borderBottomWidth: 0,
									width: "90%",
								}}
								contentStyle={{
									fontSize: 24,
								}}
								underlineStyle={{
									height: 0,
								}}
								underlineColor="transparent"
								selectionColor={theme.colors.primary}
							/>
						</View>
						<View
							style={{
								flexDirection: "row",
								alignItems: "center",
								justifyContent: "space-between",
								marginTop: 24,
							}}
						>
							<Text style={[theme.fonts.body]}>Linked payment modes</Text>
							<TouchableOpacity
								style={{
									flexDirection: "row",
									alignItems: "center",
									justifyContent: "center",
									gap: 10,
								}}
								onPress={() => {
									paymentModeRef.current?.present();
								}}
							>
								<AntDesign name="plus" size={20} color="black" />
								<Text style={[theme.fonts.body]}>Add</Text>
							</TouchableOpacity>
						</View>
						<View
							style={{
								height: 300,
								alignItems: "center",
								gap: 12,
								width: "90%",
								alignSelf: "center",
								justifyContent: "center",
							}}
						>
							<Feather name="link-2" size={48} color="black" />
							<Text
								style={[theme.fonts.subtitleMedium, { textAlign: "center" }]}
							>
								Add your payment modes
							</Text>
							<Text
								style={[theme.fonts.captionRegular, { textAlign: "center" }]}
							>
								You can add as Debit Card, UPI or other payment modes to use
								with this bank account
							</Text>
						</View>
						<Button
							onPress={handleSave}
							style={{ position: "absolute", right: 0, bottom: -10 }}
							text="Save"
						/>
					</View>
				</BottomSheetView>
			</BottomSheetModal>

			<PaymentModeBottomSheet
				paymentModeRef={paymentModeRef}
				onSavePaymentMode={handleSavePaymentMode}
			/>
		</>
	);
}
