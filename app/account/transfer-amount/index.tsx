import React, { useState } from "react";
import {
	View,
	Text,
	StyleSheet,
	Alert,
	Platform,
	KeyboardAvoidingView,
	ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/app/store";
import { useTheme } from "@/ThemeContext";
import Header from "@/components/Header";
import DropDownPicker from "react-native-dropdown-picker";
import Button from "@/components/Themed/Button";
import { TextInput } from "react-native-paper";
import {
	AccountTransferData,
	createAccountTransfer,
} from "@/app/reducers/useAccountSlice";
import { router } from "expo-router";

export default function TransferBalance() {
	const { theme } = useTheme();
	const { accounts, status } = useSelector((state: RootState) => state.account);

	const [data, setData] = useState<AccountTransferData>({
		date: new Date().toISOString(),
		fromAccountId: -1,
		toAccountId: -1,
		amount: "0",
		id: 1,
		notes: "",
	});

	const [fromAccountOpen, setFromAccountOpen] = useState(false);
	const [toAccountOpen, setToAccountOpen] = useState(false);

	const dispatch = useDispatch<AppDispatch>();

	const accountOptions = accounts.map(
		(account: { id: number; name: string }) => ({
			label: account.name,
			value: account.id,
		})
	);

	const handleTransfer = async () => {
		if (
			data.fromAccountId === -1 ||
			data.toAccountId === -1 ||
			parseFloat(data.amount) <= 0
		) {
			Alert.alert("Error", "Please fill in all fields correctly.");
			return;
		}

		if (data.fromAccountId === data.toAccountId) {
			Alert.alert("Error", "From and To accounts cannot be the same.");
			return;
		}

		const fromAccount = accounts.find(
			(account) => account.id === data.fromAccountId
		);

		// Validate the balance
		if (!fromAccount) {
			Alert.alert("Error", "Source account not found.");
			return;
		}

		if (parseFloat(fromAccount.balance) < parseFloat(data.amount)) {
			Alert.alert(
				"Insufficient Balance",
				`The source account does not have enough balance to transfer. Available balance: ${fromAccount.balance}`
			);
			return;
		}

		try {
			const action = await dispatch(
				createAccountTransfer({
					fromAccountId: data.fromAccountId,
					toAccountId: data.toAccountId,
					amount: data.amount,
					notes: data.notes,
				})
			);

			if (createAccountTransfer.fulfilled.match(action)) {
				router.replace("/(tabs)/account");
			} else {
				Alert.alert("Error", "Failed to transfer amount");
			}
		} catch (error) {
			Alert.alert("Error", "Failed to transfer amount");
		}
	};

	return (
		<SafeAreaView
			style={{
				flex: 1,
				backgroundColor: theme.colors.background,
				paddingHorizontal: 16,
			}}
		>
			<KeyboardAvoidingView
				style={{ flex: 1 }}
				behavior={Platform.OS === "ios" ? "padding" : "height"}
			>
				<ScrollView
					nestedScrollEnabled={true}
					contentContainerStyle={{ flexGrow: 1 }}
				>
					<Header route={"/(tabs)/user"} text={"Transfer amount"} />
					<View style={styles.form}>
						{/* From Account */}
						<Text
							style={[
								theme.fonts.h6Medium,
								{ marginVertical: 10, marginTop: 20 },
							]}
						>
							From Account
						</Text>
						<DropDownPicker
							zIndex={2000}
							open={fromAccountOpen}
							setOpen={setFromAccountOpen}
							value={data.fromAccountId}
							setValue={(callback) =>
								setData((prev) => ({
									...prev,
									fromAccountId:
										typeof callback === "function"
											? callback(prev.fromAccountId)
											: callback,
								}))
							}
							items={accountOptions.map((account) => ({
								...account,
								disabled: account.value === data.toAccountId, // Disable if selected in "To Account"
							}))}
							itemKey="value"
							placeholder="Select an account"
							listMode="SCROLLVIEW"
							style={{
								borderColor: theme.colors.lightGreyTint,
								borderRadius: 12,
								height: 59,
							}}
							dropDownContainerStyle={{
								borderColor: theme.colors.lightGreyTint,
							}}
						/>

						{/* To Account */}
						<Text
							style={[
								theme.fonts.h6Medium,
								{ marginVertical: 10, marginTop: 20 },
							]}
						>
							To Account
						</Text>
						<DropDownPicker
							zIndex={1000}
							open={toAccountOpen}
							setOpen={setToAccountOpen}
							value={data.toAccountId}
							setValue={(callback) =>
								setData((prev) => ({
									...prev,
									toAccountId:
										typeof callback === "function"
											? callback(prev.toAccountId)
											: callback,
								}))
							}
							items={accountOptions.map((account) => ({
								...account,
								disabled: account.value === data.fromAccountId, // Disable if selected in "From Account"
							}))}
							listMode="SCROLLVIEW"
							itemKey="value"
							placeholder="Select an account"
							style={{
								borderColor: theme.colors.lightGreyTint,
								borderRadius: 12,
								height: 59,
							}}
							dropDownContainerStyle={{
								borderColor: theme.colors.lightGreyTint,
							}}
						/>

						{/* Amount */}
						<Text
							style={[
								theme.fonts.h6Medium,
								{ marginVertical: 10, marginTop: 20 },
							]}
						>
							Amount
						</Text>

						<TextInput
							placeholder="Enter amount"
							mode="outlined"
							value={data.amount}
							onChangeText={(value) => {
								const numericAmount = value.replace(/[^0-9]/g, "");
								setData((prev) => ({ ...prev, amount: numericAmount }));
							}}
							keyboardType="numeric"
							autoCorrect={false}
							style={{ backgroundColor: theme.colors.background }}
							outlineStyle={{
								borderRadius: 12,
								borderColor: theme.colors.lightGreyTint,
							}}
						/>

						{/* Notes */}
						<Text
							style={[
								theme.fonts.h6Medium,
								{ marginVertical: 10, marginTop: 20 },
							]}
						>
							Notes
						</Text>
						<TextInput
							placeholder="Any description"
							mode="outlined"
							multiline={true}
							value={data.notes}
							onChangeText={(value) =>
								setData((prev) => ({ ...prev, notes: value }))
							}
							keyboardType="ascii-capable"
							autoCorrect={false}
							autoCapitalize={"none"}
							numberOfLines={4}
							style={{
								backgroundColor: theme.colors.background,
								textAlignVertical: "top",
								height: 100,
							}}
							outlineStyle={{
								borderRadius: 12,
								borderColor: theme.colors.lightGreyTint,
							}}
						/>

						{/* Submit Button */}
						<Button
							text="Transfer"
							loading={status === "loading"}
							onPress={handleTransfer}
							style={{ marginVertical: 20 }}
						/>
					</View>
				</ScrollView>
			</KeyboardAvoidingView>
		</SafeAreaView>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		paddingHorizontal: 16,
	},
	form: {
		marginTop: 20,
	},
});
