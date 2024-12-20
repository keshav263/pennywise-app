import {
	StyleSheet,
	Text,
	View,
	TextInput,
	TouchableOpacity,
	Alert,
} from "react-native";
import React, { useEffect, useRef, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import Header from "@/components/Header";
import { router, useLocalSearchParams } from "expo-router";
import {
	AntDesign,
	Entypo,
	EvilIcons,
	FontAwesome,
	MaterialIcons,
} from "@expo/vector-icons";
import { useDispatch, useSelector } from "react-redux";
import {
	createExpense,
	deleteExpense,
	editExpense,
	TransactionData,
	TransactionPopulatedData,
} from "@/app/reducers/useExpenseSlice";
import { useTheme } from "@/ThemeContext";
import DateTimePickerModal from "react-native-modal-datetime-picker";
import Button from "@/components/Themed/Button";
import { BottomSheetModal } from "@gorhom/bottom-sheet";
import CategoryBottomSheet from "@/components/bottom-sheet/category";
import PaymentModeBottomSheet from "@/components/bottom-sheet/paymentModeToggle";
import { getLighterColor } from "@/app/services/utils";
import { AppDispatch, RootState } from "@/app/store";
import {
	createIncome,
	deleteIncome,
	editIncome,
} from "../reducers/useIncomeSlice";
import { useMonthlyBudget } from "@/hooks/useMonthlyBudget";
import {
	getBudgetForCategoryAndMonth,
	getTotalSpent,
} from "../services/budgetUtils";
import TxnPageAd from "@/components/advertisements/TxnPageAd";

const index = () => {
	const { transactionId, transactionType } = useLocalSearchParams();

	const { theme } = useTheme();

	const dispatch = useDispatch<AppDispatch>();
	const { emailVerified } = useSelector((state: RootState) => state.auth);
	const { accounts } = useSelector((state: RootState) => state.account);
	const { budgets } = useSelector((state: RootState) => state.budget);
	const { categories } = useSelector((state: RootState) => state.category);

	const {
		expenses,
		status: expenseStatus,
		groupedExpeneses,
	} = useSelector((state: RootState) => state.expense);
	const { incomes, status: incomeStatus } = useSelector(
		(state: RootState) => state.income
	);

	const [showDatePicker, setShowDatePicker] = useState(false);
	const [showTimePicker, setShowTimePicker] = useState(false);
	const categorySheetRef = useRef<BottomSheetModal>(null);
	const paymentSheetRef = useRef<BottomSheetModal>(null);

	const [data, setData] = useState<TransactionPopulatedData>({
		id: 0,
		type: "EXPENSE",
		account: accounts[0],
		amount: "0",
		date: new Date().toISOString(),
		notes: "",
		category: categories[0] || {
			type: "",
			id: "",
			name: "",
			description: "",
			icon: "",
			color: "",
		},
	});

	useEffect(() => {
		if (transactionId) {
			// console.log({ transactionId });
			// console.log({ transactionType });
			if (transactionType === "INCOME") {
				let income = incomes.find(
					(i: TransactionData) => i.id.toString() === transactionId
				);
				// console.log({ income });
				if (income) {
					const account =
						accounts.find((acc) => acc.id === income.account) || accounts[0];

					setData({
						...income,
						account: account,
					});
				}
			}

			if (transactionType === "EXPENSE") {
				const expense = expenses.find(
					(e: TransactionData) => e.id.toString() === transactionId
				);
				// console.log({ expense });
				if (expense) {
					const account =
						accounts.find((acc) => acc.id === expense.account) || accounts[0];

					setData({
						...expense,
						account: account,
					});
				}
			}
		} else {
			setData({
				id: 0,
				type: "EXPENSE",
				account: accounts[0],
				amount: "0",
				date: new Date().toISOString(),
				category: categories[0] || {
					type: "",
					id: "",
					name: "",
					description: "",
					icon: "",
					color: "",
				},
			});
		}
	}, [transactionId]);

	const onChangeDate = (selectedDate: Date | undefined) => {
		setShowDatePicker(false);
		// console.log({ selectedDate });
		if (selectedDate) {
			// Format the selected date in YYYY-MM-DD format
			const currentDate = selectedDate.toISOString().split("T")[0];
			setData((prevData) => ({
				...prevData,
				date: `${currentDate}T${data.date.split("T")[1] || ""}`, // Preserve the time part if available
			}));
		}
	};

	const onChangeTime = (selectedTime: Date | undefined) => {
		setShowTimePicker(false);
		// console.log({ selectedTime });
		if (selectedTime) {
			// Format the selected time in HH:mm:ss format
			const currentTime = selectedTime.toTimeString().split(" ")[0];
			// console.log(currentTime);

			setData((prevData) => ({
				...prevData,
				date: `${data.date.split("T")[0] || ""}T${currentTime}`, // Preserve the date part if available
			}));
		}
	};

	const saveTransaction = async () => {
		try {
			if (data.type === "EXPENSE") {
				if (data.id) {
					const action = await dispatch(
						editExpense({
							id: data.id,
							categoryId: data.category.id,
							accountId: data.account.id,
							amount: parseInt(data.amount),
							date: data.date,
							notes: data.notes || "",
						})
					);

					if (editExpense.fulfilled.match(action)) {
						Alert.alert("Success", "Expense edited successfully");
						setData({
							id: 0,
							type: "EXPENSE",
							account: accounts[0],
							amount: "0",
							date: new Date().toISOString(),
							category: categories[0] || {
								type: "",
								id: "",
								name: "",
								description: "",
								icon: "",
								color: "",
							},
						});
						router.replace("/user");
					} else if (editExpense.rejected.match(action)) {
						const errorMessage = action.payload as string;
						Alert.alert("Error", errorMessage || "Something went wrong.");
					} else {
						Alert.alert("Error", "An unexpected error occurred.");
					}
				} else {
					const action = await dispatch(
						createExpense({
							categoryId: data.category.id,
							accountId: data.account.id.toString(),
							amount: data.amount,
							date: data.date,
							notes: data.notes || "",
						})
					);
					if (createExpense.fulfilled.match(action)) {
						Alert.alert("Success", "Expense created successfully");
						setData({
							id: 0,
							type: "EXPENSE",
							account: accounts[0],
							amount: "0",
							date: new Date().toISOString(),
							category: categories[0] || {
								type: "",
								id: "",
								name: "",
								description: "",
								icon: "",
								color: "",
							},
						});
						router.replace("/user");
					} else if (createExpense.rejected.match(action)) {
						const errorMessage = action.payload as string;
						Alert.alert("Error", errorMessage || "Something went wrong.");
					} else {
						Alert.alert("Error", "An unexpected error occurred.");
					}
				}

				return;
			}

			if (data.type === "INCOME") {
				if (data.id) {
					const action = await dispatch(
						editIncome({
							id: data.id,
							categoryId: data.category.id,
							accountId: data.account.id,
							amount: parseInt(data.amount),
							date: data.date,
							notes: data.notes || "",
						})
					);

					if (editIncome.fulfilled.match(action)) {
						Alert.alert("Success", "Income edited successfully");
						setData({
							id: 0,
							type: "EXPENSE",
							account: accounts[0],
							amount: "0",
							date: new Date().toISOString(),
							category: categories[0] || {
								type: "",
								id: "",
								name: "",
								description: "",
								icon: "",
								color: "",
							},
						});
						router.replace("/user");
					} else if (editIncome.rejected.match(action)) {
						const errorMessage = action.payload as string;
						Alert.alert("Error", errorMessage || "Something went wrong.");
					} else {
						Alert.alert("Error", "An unexpected error occurred.");
					}
				} else {
					const action = await dispatch(
						createIncome({
							categoryId: data.category.id,
							accountId: data.account.id,
							amount: parseInt(data.amount),
							date: data.date,
							notes: data.notes || "",
						})
					);
					if (createIncome.fulfilled.match(action)) {
						Alert.alert("Success", "Income created successfully");
						setData({
							id: 0,
							type: "EXPENSE",
							account: accounts[0],
							amount: "0",
							date: new Date().toISOString(),
							category: categories[0] || {
								type: "",
								id: "",
								name: "",
								description: "",
								icon: "",
								color: "",
							},
						});
						router.replace("/user");
					} else if (createIncome.rejected.match(action)) {
						const errorMessage = action.payload as string;
						Alert.alert("Error", errorMessage || "Something went wrong.");
					} else {
						Alert.alert("Error", "An unexpected error occurred.");
					}
				}
			}
		} catch (error) {
			console.error(error);
		}
	};

	const handleSave = async () => {
		if (!emailVerified) {
			return Alert.alert(
				"Email verification required",
				"Please verify your email to add transactions"
			);
		}

		try {
			// Get the budget for the category and date
			const budget = getBudgetForCategoryAndMonth(
				data.category,
				data.date,
				budgets
			);

			if (!budget) {
				return await saveTransaction();
			}

			// If a budget is found, proceed with checking if the expense exceeds the budget

			const { totalSpent } = getTotalSpent(budget, groupedExpeneses);
			const budgetLimit = parseFloat(budget.totalLimit);

			let newTotalSpent = totalSpent;
			if (data.id) {
				const existingExpense = expenses.find(
					(expense) => expense.id === data.id
				);
				if (existingExpense) {
					const oldAmount = parseFloat(existingExpense.amount); // Existing amount
					newTotalSpent -= oldAmount; // Deduct the old amount from totalSpent
				} // Deduct the old expense from totalSpent
			}

			// Calculate the total amount spent after adding the new expense
			const newExpenseAmount = parseFloat(data.amount);
			newTotalSpent = newTotalSpent + newExpenseAmount;

			// Check if the new expense will exceed the budget
			if (newTotalSpent > budgetLimit) {
				// If the new expense exceeds the budget, alert the user and ask if they want to override
				Alert.alert(
					"Budget Exceeded",
					`The new expense will exceed your budget limit. You have already spent ${totalSpent.toFixed(
						2
					)}. Your budget limit is ${budgetLimit.toFixed(
						2
					)}, and the new expense would make the total spent ${newTotalSpent.toFixed(
						2
					)}.`,
					[
						{
							text: "Cancel",
							onPress: () => {
								console.log("User canceled the expense creation.");
							},
							style: "cancel",
						},
						{
							text: "Proceed",
							onPress: async () => {
								// Proceed with saving or editing the expense
								await saveTransaction();
							},
						},
					]
				);
				return; // Stop execution until the user makes a decision
			}

			await saveTransaction();
		} catch (error) {
			console.error(error);
		}
	};

	const handleDelete = async () => {
		try {
			if (data.type === "EXPENSE") {
				const action = await dispatch(deleteExpense({ id: data.id }));

				if (action.type.endsWith("fulfilled")) {
					Alert.alert("Success", "Expense deleted successfully.");
					router.replace("/user"); // Redirect or navigate back
				} else {
					const errorMessage = action.payload as string;
					Alert.alert("Error", errorMessage || "Unable to delete expense.");
				}
			} else if (data.type === "INCOME") {
				const action = await dispatch(deleteIncome({ id: data.id }));

				if (action.type.endsWith("fulfilled")) {
					Alert.alert("Success", "Income deleted successfully.");
					router.replace("/user"); // Redirect or navigate back
				} else {
					const errorMessage = action.payload as string;
					Alert.alert("Error", errorMessage || "Unable to delete income.");
				}
			}
		} catch (error) {
			Alert.alert("Error", "Something went wrong. Please try again.");
		}
	};

	return (
		<SafeAreaView style={{ paddingHorizontal: 16, flex: 1 }}>
			<Header
				route={"/home"}
				text={transactionId ? "Edit transaction" : "Add transaction"}
				{...(transactionId && {
					extremeRightIcon: "delete",
					onPressExtremeRight: handleDelete,
				})}
			/>

			{transactionId ? (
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

			<View
				style={{
					flexDirection: "row",
					alignItems: "center",
					marginTop: 18,
				}}
			>
				<View
					style={{ flexDirection: "row", alignItems: "center", width: "50%" }}
				>
					<View
						style={{
							alignItems: "center",
							alignSelf: "flex-end",
							width: "20%",
						}}
					>
						<AntDesign name="calendar" size={24} color={data.category.color} />
					</View>
					<TouchableOpacity
						onPress={() => {
							setShowDatePicker(true);
						}}
						style={{ marginLeft: 15 }}
					>
						<Text>{data.date.split("T")[0]}</Text>
					</TouchableOpacity>
				</View>

				<View
					style={{ flexDirection: "row", alignItems: "center", width: "50%" }}
				>
					<View
						style={{
							alignItems: "center",
							alignSelf: "flex-end",
							width: "20%",
						}}
					>
						<AntDesign
							name="clockcircleo"
							size={24}
							color={data.category.color}
						/>
					</View>
					<TouchableOpacity
						onPress={() => {
							setShowTimePicker(true);
						}}
						style={{ marginLeft: 15 }}
					>
						<Text>{data.date.split("T")[1]?.split(".")[0]}</Text>
					</TouchableOpacity>
				</View>
			</View>

			<CategoryBottomSheet
				data={data}
				setData={setData}
				bottomSheetModalRef={categorySheetRef}
			/>

			<PaymentModeBottomSheet
				data={data}
				setData={setData}
				paymentModeRef={paymentSheetRef}
			/>

			<DateTimePickerModal
				isVisible={showDatePicker}
				mode="date"
				onConfirm={onChangeDate}
				onCancel={() => setShowDatePicker(false)}
			/>

			<DateTimePickerModal
				isVisible={showTimePicker}
				mode="time"
				onConfirm={onChangeTime}
				onCancel={() => setShowTimePicker(false)}
			/>

			<View style={{ gap: 18, marginTop: 20 }}>
				<View
					style={{
						flexDirection: "row",
						alignItems: "center",
					}}
				>
					<View
						style={{
							alignItems: "center",
							alignSelf: "flex-end",
							width: "10%",
						}}
					>
						<FontAwesome name="rupee" size={24} color={data.category.color} />
					</View>
					<View
						style={{
							gap: 2,
							marginLeft: 15,

							width: "100%",
						}}
					>
						<Text style={[theme.fonts.tinyRegular]}>Amount</Text>
						<TextInput
							placeholder="0"
							value={data.amount.toString()}
							onChangeText={(amount) => {
								// Remove any non-numeric characters
								const numericAmount = amount.replace(/[^0-9]/g, "");
								setData({ ...data, amount: numericAmount });
							}}
							style={{
								borderBottomWidth: 0,
								width: "100%",
								fontSize: 24,
							}}
							keyboardType="numeric" // Opens numeric keypad on mobile
						/>
					</View>
				</View>

				<View
					style={{
						flexDirection: "row",
						alignItems: "center",
						alignSelf: "flex-end",
					}}
				>
					<View style={{ alignItems: "center", width: "10%" }}>
						<AntDesign
							name={data.category.icon}
							size={24}
							color={data.category.color}
						/>
					</View>

					<TouchableOpacity
						style={{
							flexDirection: "row",
							alignItems: "center",
							justifyContent: "space-between",
							width: "90%",
						}}
						onPress={() => categorySheetRef.current?.present()}
					>
						<View style={{ gap: 8, marginLeft: 15 }}>
							<Text style={[theme.fonts.tinyRegular]}>Category</Text>
							<Text style={[theme.fonts.h5Regular]}>{data.category.name}</Text>
						</View>
						<EvilIcons name="chevron-right" size={24} color="black" />
					</TouchableOpacity>
				</View>

				<View
					style={{
						flexDirection: "row",
						alignItems: "center",
						alignSelf: "flex-end",
					}}
				>
					<View style={{ alignItems: "center", width: "10%" }}>
						<MaterialIcons
							name="account-balance"
							size={24}
							color={data.category.color}
						/>
					</View>

					<TouchableOpacity
						style={{
							flexDirection: "row",
							alignItems: "center",
							justifyContent: "space-between",
							width: "90%",
						}}
						onPress={() => paymentSheetRef.current?.present()}
					>
						<View style={{ gap: 8, marginLeft: 15 }}>
							<Text style={[theme.fonts.tinyRegular]}>Payment Mode</Text>
							<Text style={[theme.fonts.h5Regular]}>{data.account.name}</Text>
						</View>
					</TouchableOpacity>
				</View>
				<View
					style={{
						flexDirection: "row",
						alignItems: "center",
					}}
				>
					<View
						style={{
							alignItems: "center",
							// alignSelf: "flex-end",
							width: "10%",
						}}
					>
						<FontAwesome
							name="paperclip"
							size={24}
							color={data.category.color}
						/>
					</View>
					<View
						style={{
							gap: 2,
							marginLeft: 15,

							width: "90%",
						}}
					>
						<Text style={[theme.fonts.tinyRegular]}>Notes</Text>
						<TextInput
							placeholder="Add notes"
							value={data.notes}
							onChangeText={(value) => {
								setData({ ...data, notes: value });
							}}
							multiline={true}
							numberOfLines={3}
							style={[
								theme.fonts.h5Regular,

								{
									borderBottomWidth: 0,
									width: "100%",
								},
							]}
							keyboardType="ascii-capable" // Opens numeric keypad on mobile
						/>
					</View>
				</View>
			</View>
			<TxnPageAd />
			<Button
				loading={expenseStatus === "loading" || incomeStatus === "loading"}
				style={{
					position: "absolute",
					backgroundColor: theme.colors.primary,
					bottom: 24,
					alignSelf: "center",
					width: "100%",
				}}
				text="Continue"
				onPress={handleSave}
			></Button>
		</SafeAreaView>
	);
};

export default index;

const styles = StyleSheet.create({});
