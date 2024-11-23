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
import { FlatList } from "react-native-gesture-handler";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/app/store";
import { router } from "expo-router";
import Toast from "react-native-root-toast";

interface BottomSheetProps {
	bottomSheetModalRef: React.RefObject<BottomSheetModal>;
	id: string;
}

export default function Account(props: BottomSheetProps) {
	const { theme } = useTheme();

	const dispatch = useDispatch<AppDispatch>();

	const [data, setData] = useState<AccountData>({
		id: 0,
		name: "",
		balance: "",
		linkedPaymentModes: [],
	});

	const [editingPaymentModeIndex, setEditingPaymentModeIndex] = useState<
		number | null
	>(null);

	const paymentModeRef = useRef<BottomSheetModal>(null);
	const { accounts, status } = useSelector((state: RootState) => state.account);

	const handleSavePaymentMode = (paymentMode: string) => {
		if (editingPaymentModeIndex !== null) {
			// If editing, replace the existing payment mode
			handleEditPaymentMode(paymentMode, editingPaymentModeIndex);
			setEditingPaymentModeIndex(null);
		} else {
			// If adding a new payment mode
			setData({
				...data,
				linkedPaymentModes: [...data.linkedPaymentModes, paymentMode],
			});
		}
	};

	const handleEditPaymentMode = (paymentMode: string, index: number) => {
		const updatedPaymentModes = [...data.linkedPaymentModes];
		updatedPaymentModes[index] = paymentMode;
		setData({ ...data, linkedPaymentModes: updatedPaymentModes });
	};

	const handleRemovePaymentMode = (index: number) => {
		const updatedPaymentModes = [...data.linkedPaymentModes];
		updatedPaymentModes.splice(index, 1);
		setData({ ...data, linkedPaymentModes: updatedPaymentModes });
	};

	const showToast = (message: string, options = {}) => {
		Toast.show(message, {
			duration: Toast.durations.SHORT,
			position: Toast.positions.BOTTOM,
			backgroundColor: "red",
			textColor: "white",
			...options,
		});
	};

	const handleSave = async () => {
		if (!data.name) {
			showToast("Please enter a valid name");
			return;
		}
		// console.log({ data });
		if (data.id) {
			// Editing an existing category
			const action = await dispatch(
				editAccount({
					id: data.id,
					name: data.name,
					balance: parseInt(data.balance),
					linkedPaymentModes: data.linkedPaymentModes,
				})
			);
			if (editAccount.fulfilled.match(action)) {
				Alert.alert("Success", "Account edited successfully");
				props.bottomSheetModalRef.current?.dismiss();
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
					balance: parseInt(data.balance),
					linkedPaymentModes: data.linkedPaymentModes,
				})
			);
			if (createAccount.fulfilled.match(action)) {
				Alert.alert("Success", "Account added successfully");
				props.bottomSheetModalRef.current?.dismiss();
			} else if (createAccount.rejected.match(action)) {
				const errorMessage = action.payload as string;
				Alert.alert("Error", errorMessage || "Something went wrong.");
			} else {
				Alert.alert("Error", "An unexpected error occurred.");
			}
		}
	};

	useEffect(() => {
		// console.log(props.id);
		// console.log(accounts.length);
		if (props.id) {
			if (accounts.length === 0) {
				// console.log("Accounts are not yet loaded.");
				return;
			}

			const account = accounts.find(
				(c: AccountData) => c.id.toString() === props.id.toString()
			);
			setData({
				id: account?.id || 0,
				name: account?.name || "",
				balance: account?.balance || "",
				linkedPaymentModes: account?.linkedPaymentModes || [],
			});
		}
	}, [props.id, accounts]);

	const renderPaymentModeItem = ({
		item,
		index,
	}: {
		item: string;
		index: number;
	}) => (
		<View
			style={{
				flexDirection: "row",
				alignItems: "center",
				justifyContent: "space-between",
				paddingVertical: 8,
			}}
		>
			<Text style={[theme.fonts.body]}>{item}</Text>
			<View style={{ flexDirection: "row", gap: 10 }}>
				<TouchableOpacity
					onPress={() => {
						// Set index to edit mode and open bottom sheet
						setEditingPaymentModeIndex(index);
						paymentModeRef.current?.present();
					}}
				>
					<Feather name="edit" size={20} color={theme.colors.primary} />
				</TouchableOpacity>
				<TouchableOpacity onPress={() => handleRemovePaymentMode(index)}>
					<AntDesign name="delete" size={20} color={theme.colors.error} />
				</TouchableOpacity>
			</View>
		</View>
	);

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
						<AntDesign
							onPress={() => {
								props.bottomSheetModalRef.current?.dismiss();
							}}
							name="close"
							size={24}
							color="black"
						/>
					</View>
					<View style={{ marginTop: 12, gap: 12, flex: 1 }}>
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
								disabled={data.name === "Cash"}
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
								keyboardType="decimal-pad"
								value={data.balance.toString()}
								onChangeText={(balance) => {
									const numericAmount = balance.replace(/[^0-9]/g, "");
									setData({ ...data, balance: numericAmount });
								}}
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
									setEditingPaymentModeIndex(null);
									paymentModeRef.current?.present();
								}}
							>
								<AntDesign name="plus" size={20} color="black" />
								<Text style={[theme.fonts.body]}>Add</Text>
							</TouchableOpacity>
						</View>
						<FlatList
							data={data.linkedPaymentModes}
							contentContainerStyle={{
								paddingBottom: 40,
							}}
							renderItem={renderPaymentModeItem}
							keyExtractor={(item, index) => `${item}-${index}`}
							ListEmptyComponent={() => (
								<View
									style={{
										alignItems: "center",
										gap: 12,
										width: "90%",
										alignSelf: "center",
										justifyContent: "center",
									}}
								>
									<Feather name="link-2" size={48} color="black" />
									<Text
										style={[
											theme.fonts.subtitleMedium,
											{ textAlign: "center" },
										]}
									>
										Add your payment modes
									</Text>
									<Text
										style={[
											theme.fonts.captionRegular,
											{ textAlign: "center" },
										]}
									>
										You can add Debit Card, UPI, or other payment modes to use
										with this account.
									</Text>
								</View>
							)}
							style={{ marginTop: 12 }}
						/>
						<Button
							loading={status === "loading"}
							onPress={handleSave}
							style={{ position: "absolute", right: 0, bottom: 40 }}
							text="Save"
						/>
					</View>
				</BottomSheetView>
			</BottomSheetModal>

			<PaymentModeBottomSheet
				bottomSheetModalRef={paymentModeRef}
				onSave={handleSavePaymentMode}
				initialPaymentMode={
					editingPaymentModeIndex !== null
						? data.linkedPaymentModes[editingPaymentModeIndex]
						: ""
				}
			/>
		</>
	);
}
