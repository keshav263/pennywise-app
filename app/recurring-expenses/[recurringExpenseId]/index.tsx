import {
	View,
	Text,
	KeyboardAvoidingView,
	Platform,
	ScrollView,
	StyleSheet,
	Alert,
} from "react-native";
import React, { useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "@/ThemeContext";
import Header from "@/components/Header";
import Button from "@/components/Themed/Button";
import {
	createRecurringExpense,
	deleteRecurringExpense,
	editRecurringExpense,
	RecurringExpenseData,
} from "@/app/reducers/useRecurringExpenseSlice";
import DropDownPicker from "react-native-dropdown-picker";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/app/store";
import { TextInput } from "react-native-paper";
import DateTimePickerModal from "react-native-modal-datetime-picker";
import { router, useLocalSearchParams } from "expo-router";

export default function index() {
	const { theme } = useTheme();

	const { recurringExpenseId } = useLocalSearchParams();

	const { accounts } = useSelector((state: RootState) => state.account);
	const { categories } = useSelector((state: RootState) => state.category);

	const { status, recurringExpenses } = useSelector(
		(state: RootState) => state.recurringExpense
	);

	const dispatch = useDispatch<AppDispatch>();
	const [showDatePicker, setShowDatePicker] = useState(false);

	const [data, setData] = useState<RecurringExpenseData>({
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

	const handleSave = async () => {
		try {
			if (recurringExpenseId === "add") {
				const action = await dispatch(createRecurringExpense(data));

				if (createRecurringExpense.fulfilled.match(action)) {
					router.replace("/recurring-expenses");
				} else if (createRecurringExpense.rejected.match(action)) {
					return Alert.alert("Error", "Something went wrong.");
				} else {
					return Alert.alert("Error", "Something went wrong.");
				}

				return;
			}

			const action = await dispatch(editRecurringExpense(data));

			if (editRecurringExpense.fulfilled.match(action)) {
				router.replace("/recurring-expenses");
			} else if (editRecurringExpense.rejected.match(action)) {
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
			const action = await dispatch(deleteRecurringExpense(data.id));

			if (action.type.endsWith("fulfilled")) {
				router.replace("/recurring-expenses"); // Redirect or navigate back
			} else {
				const errorMessage = action.payload as string;
				Alert.alert("Error", errorMessage || "Unable to delete expense.");
			}
		} catch (error) {
			Alert.alert("Error", "Something went wrong. Please try again.");
		}
	};

	useEffect(() => {
		if (recurringExpenseId !== "add") {
			const recurringExpense = recurringExpenses.find(
				(e: RecurringExpenseData) => e.id.toString() === recurringExpenseId
			);
			// console.log({ expense });
			if (recurringExpense) {
				setData({
					...recurringExpense,
					startDate: new Date(recurringExpense.startDate)
						.toISOString()
						.slice(0, 10),
					amount: recurringExpense.amount.toString(),
				});
			}
		}
	}, [recurringExpenseId]);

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
						route={"/recurring-expenses"}
						text={"Set up recurring expense"}
						{...(recurringExpenseId !== "add" && {
							extremeRightIcon: "delete",
							onPressExtremeRight: handleDelete,
							extremeRightLoading: status === "loading",
						})}
					/>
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
							onPress={() => setShowDatePicker(true)}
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
						onConfirm={(selectedDate: Date) => {
							setData({
								...data,
								startDate: selectedDate.toISOString().slice(0, 10),
							});
							setShowDatePicker(false);
						}}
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
