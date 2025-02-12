import {
	View,
	Text,
	KeyboardAvoidingView,
	Platform,
	ScrollView,
	StyleSheet,
	Alert,
	TouchableOpacity,
} from "react-native";
import React, { useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "@/ThemeContext";
import Header from "@/components/Header";
import Button from "@/components/Themed/Button";
import {
	createRecurringTransaction,
	deleteRecurringTransaction,
	editRecurringTransaction,
	RecurringTransactionData,
} from "@/app/reducers/useRecurringTransactionSlice";
import DropDownPicker from "react-native-dropdown-picker";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/app/store";
import { TextInput } from "react-native-paper";
import DateTimePickerModal from "react-native-modal-datetime-picker";
import { router, useLocalSearchParams } from "expo-router";
import { getLighterColor } from "@/app/services/utils";

export default function index() {
	const { theme } = useTheme();

	const { recurringTransactionId, recurringTransactionType } =
		useLocalSearchParams();

	const { accounts } = useSelector((state: RootState) => state.account);
	const { categories } = useSelector((state: RootState) => state.category);

	const { status, recurringTransactions } = useSelector(
		(state: RootState) => state.recurringTransaction
	);

	const dispatch = useDispatch<AppDispatch>();
	const [showDatePicker, setShowDatePicker] = useState(false);

	const [isStartDate, setIsStartDate] = useState(true); // Add this to track which date is being edited

	const [data, setData] = useState<RecurringTransactionData>({
		name: "",
		startDate: new Date().toISOString().slice(0, 10),
		endDate: new Date().toISOString().slice(0, 10),
		accountId: -1,
		categoryId: -1,
		amount: "0",
		id: -1,
		notes: "",
		frequency: "DAILY",
		nextOccurrenceDate: new Date().toISOString(),
		type: "EXPENSE",
	});

	const [accountOpen, setAccountOpen] = useState(false);
	const [categoryOpen, setCategoryOpen] = useState(false);
	const [frequencyOpen, setFrequencyOpen] = useState(false);

	const accountOptions = accounts.map(
		(account: { id: number; name: string }) => ({
			label: account.name,
			value: account.id,
		})
	);

	const categoryOptions = categories.map(
		(category: { id: string; name: string }) => ({
			label: category.name,
			value: Number(category.id),
		})
	);

	const handleConfirm = (date: Date) => {
		setShowDatePicker(false);
		if (isStartDate) {
			setData({ ...data, startDate: date.toISOString().slice(0, 10) });
		} else {
			setData({ ...data, endDate: date.toISOString().slice(0, 10) });
		}
	};

	const handleSave = async () => {
		try {
			if (recurringTransactionId === "add") {
				const action = await dispatch(createRecurringTransaction(data));

				if (createRecurringTransaction.fulfilled.match(action)) {
					router.replace("/recurring-transactions");
				} else if (createRecurringTransaction.rejected.match(action)) {
					return Alert.alert("Error", "Something went wrong.");
				} else {
					return Alert.alert("Error", "Something went wrong.");
				}

				return;
			}

			const action = await dispatch(editRecurringTransaction(data));

			if (editRecurringTransaction.fulfilled.match(action)) {
				router.replace("/recurring-transactions");
			} else if (editRecurringTransaction.rejected.match(action)) {
				return Alert.alert("Error", "Something went wrong.");
			} else {
				return Alert.alert("Error", "Something went wrong.");
			}
		} catch (error) {
			console.error(error);
		}
	};

	const handleDelete = async () => {
		try {
			const action = await dispatch(deleteRecurringTransaction(data.id));

			if (action.type.endsWith("fulfilled")) {
				router.replace("/recurring-transactions"); // Redirect or navigate back
			} else {
				const errorMessage = action.payload as string;
				Alert.alert("Error", errorMessage || "Unable to delete expense.");
			}
		} catch (error) {
			Alert.alert("Error", "Something went wrong. Please try again.");
		}
	};

	useEffect(() => {
		if (recurringTransactionId !== "add") {
			const recurringTransaction = recurringTransactions.find(
				(e: RecurringTransactionData) =>
					e.id.toString() === recurringTransactionId
			);
			// console.log({ expense });
			if (recurringTransaction) {
				setData({
					...recurringTransaction,
					startDate: new Date(recurringTransaction.startDate)
						.toISOString()
						.slice(0, 10),
					endDate: new Date(recurringTransaction.endDate)
						.toISOString()
						.slice(0, 10),
					amount: recurringTransaction.amount.toString(),
				});
			}
		}
	}, [recurringTransactionId]);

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
					showsVerticalScrollIndicator={false}
					nestedScrollEnabled={true}
					contentContainerStyle={{ flexGrow: 1 }}
				>
					<Header
						route={"/recurring-transactions"}
						text={"Set up recurring transaction"}
						{...(recurringTransactionId !== "add" && {
							extremeRightIcon: "delete",
							onPressExtremeRight: handleDelete,
							extremeRightLoading: status === "loading",
						})}
					/>
					{recurringTransactionId !== "add" ? (
						// If transactionId is present, just show the current type
						<View
							style={{
								flexDirection: "row",
								alignItems: "center",
								marginVertical: 24,
								marginBottom: 16,
								borderRadius: 8,
								overflow: "hidden",
							}}
						>
							<TouchableOpacity
								style={{
									width: "100%", // Full width for a single button
									alignItems: "center",
									justifyContent: "center",
									backgroundColor: theme.colors.primary,
									padding: 8,
								}}
								disabled // Disable the button as we don't want to allow changes
							>
								<Text
									style={[
										theme.fonts.bodyMedium,
										{ color: theme.colors.background },
									]}
								>
									{data.type === "EXPENSE" ? "Expense" : "Income"}
								</Text>
							</TouchableOpacity>
						</View>
					) : (
						// If transactionId is not present, show the option to switch between Expense and Income
						<View
							style={{
								flexDirection: "row",
								alignItems: "center",
								marginVertical: 24,
								marginBottom: 16,
								borderRadius: 8,
								overflow: "hidden",
							}}
						>
							<TouchableOpacity
								style={{
									width: "50%",
									alignItems: "center",
									justifyContent: "center",
									backgroundColor:
										data.type === "EXPENSE"
											? theme.colors.primary
											: getLighterColor(theme.colors.primary, 18),
									padding: 8,
								}}
								onPress={() => {
									setData((prevData) => ({ ...prevData, type: "EXPENSE" }));
								}}
							>
								<Text
									style={[
										theme.fonts.bodyMedium,
										{ color: theme.colors.background },
									]}
								>
									Expense
								</Text>
							</TouchableOpacity>
							<View
								style={{
									height: "100%",
									backgroundColor: theme.colors.background,
									width: 0.5,
								}}
							/>
							<TouchableOpacity
								style={{
									width: "50%",
									alignItems: "center",
									justifyContent: "center",
									backgroundColor:
										data.type === "INCOME"
											? theme.colors.primary
											: getLighterColor(theme.colors.primary, 18),
									padding: 8,
								}}
								onPress={() => {
									setData((prevData) => ({ ...prevData, type: "INCOME" }));
								}}
							>
								<Text
									style={[
										theme.fonts.bodyMedium,
										{ color: theme.colors.background },
									]}
								>
									Income
								</Text>
							</TouchableOpacity>
						</View>
					)}
					<View style={styles.form}>
						{/* Name */}
						<Text
							style={[
								theme.fonts.h6Medium,
								{ marginVertical: 10, marginTop: 20 },
							]}
						>
							Name
						</Text>
						<TextInput
							placeholder="Enter name"
							mode="outlined"
							value={data.name}
							onChangeText={(value) =>
								setData((prev) => ({ ...prev, name: value }))
							}
							autoCorrect={false}
							style={{ backgroundColor: theme.colors.background }}
							outlineStyle={{
								borderRadius: 12,
								borderColor: theme.colors.lightGreyTint,
							}}
						/>

						{/* Start Date */}
						<Text
							style={[
								theme.fonts.h6Medium,
								{ marginVertical: 10, marginTop: 20 },
							]}
						>
							Start Date
						</Text>
						<TextInput
							placeholder="YYYY-MM-DD"
							mode="outlined"
							value={data.startDate}
							onPress={() => {
								setIsStartDate(true);
								setShowDatePicker(true);
							}}
							style={{ backgroundColor: theme.colors.background }}
							outlineStyle={{
								borderRadius: 12,
								borderColor: theme.colors.lightGreyTint,
							}}
						/>

						{/* End Date */}
						<Text
							style={[
								theme.fonts.h6Medium,
								{ marginVertical: 10, marginTop: 20 },
							]}
						>
							End Date
						</Text>

						<TextInput
							placeholder="YYYY-MM-DD"
							mode="outlined"
							value={data.endDate}
							onPress={() => {
								setIsStartDate(false);
								setShowDatePicker(true);
							}}
							style={{ backgroundColor: theme.colors.background }}
							outlineStyle={{
								borderRadius: 12,
								borderColor: theme.colors.lightGreyTint,
							}}
						/>

						{/* Frequency */}
						<Text
							style={[
								theme.fonts.h6Medium,
								{ marginVertical: 10, marginTop: 20 },
							]}
						>
							Frequency
						</Text>
						<DropDownPicker
							zIndex={3000}
							open={frequencyOpen}
							setOpen={setFrequencyOpen}
							value={data.frequency}
							setValue={(callback) =>
								setData((prev) => ({
									...prev,
									frequency:
										typeof callback === "function"
											? callback(prev.frequency)
											: callback,
								}))
							}
							items={[
								{ label: "Daily", value: "DAILY" },
								{ label: "Weekly", value: "WEEKLY" },
								{ label: "Monthly", value: "MONTHLY" },
							]}
							itemKey="value"
							placeholder="Select frequency"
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

						{/* Choose Account */}
						<Text
							style={[
								theme.fonts.h6Medium,
								{ marginVertical: 10, marginTop: 20 },
							]}
						>
							Choose Account
						</Text>
						<DropDownPicker
							zIndex={2000}
							open={accountOpen}
							setOpen={setAccountOpen}
							value={data.accountId}
							setValue={(callback) =>
								setData((prev) => ({
									...prev,
									accountId:
										typeof callback === "function"
											? callback(prev.accountId)
											: callback,
								}))
							}
							items={accountOptions}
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

						{/* Choose Category */}
						<Text
							style={[
								theme.fonts.h6Medium,
								{ marginVertical: 10, marginTop: 20 },
							]}
						>
							Choose Category
						</Text>
						<DropDownPicker
							zIndex={1000}
							open={categoryOpen}
							setOpen={setCategoryOpen}
							value={data.categoryId}
							setValue={(callback) =>
								setData((prev) => ({
									...prev,
									categoryId:
										typeof callback === "function"
											? callback(prev.categoryId)
											: callback,
								}))
							}
							items={categoryOptions}
							listMode="SCROLLVIEW"
							itemKey="value"
							placeholder="Select a category"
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
							text="Save"
							loading={status === "loading"}
							onPress={handleSave}
							style={{ marginVertical: 20 }}
						/>
					</View>
					<DateTimePickerModal
						isVisible={showDatePicker}
						mode="date"
						onConfirm={handleConfirm}
						onCancel={() => setShowDatePicker(false)}
					/>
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
	form: {},
});
