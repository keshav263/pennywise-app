import {
	StyleSheet,
	Text,
	View,
	TextInput,
	TouchableOpacity,
	Alert,
} from "react-native";
import React, { useRef, useState } from "react";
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
	editExpense,
	TransactionData,
} from "@/app/reducers/useExpenseSlice";
import { useTheme } from "@/ThemeContext";
import DateTimePickerModal from "react-native-modal-datetime-picker";
import Button from "@/components/Themed/Button";
import { BottomSheetModal } from "@gorhom/bottom-sheet";
import CategoryBottomSheet from "@/components/bottom-sheet/category";
import PaymentModeBottomSheet from "@/components/bottom-sheet/paymentModeToggle";
import { getLighterColor } from "@/app/services/utils";
import { AppDispatch, RootState } from "@/app/store";
import { createIncome, editIncome } from "../reducers/useIncomeSlice";
const index = () => {
	const { transactionId = "add" } = useLocalSearchParams();
	console.log({ transactionId });
	const { theme } = useTheme();

	const dispatch = useDispatch<AppDispatch>();
	const { accounts } = useSelector((state: RootState) => state.account);
	const { categories } = useSelector((state: RootState) => state.category);

	const [showDatePicker, setShowDatePicker] = useState(false);
	const [showTimePicker, setShowTimePicker] = useState(false);
	const categorySheetRef = useRef<BottomSheetModal>(null);
	const paymentSheetRef = useRef<BottomSheetModal>(null);

	const [data, setData] = useState<TransactionData>({
		id: "",
		type: "EXPENSE",
		account: accounts[0] || {
			id: "",
			name: "",
			balance: "",
			linkedPaymentModes: [],
		},
		amount: "",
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

	const onChangeDate = (selectedDate: Date | undefined) => {
		setShowDatePicker(false);
		console.log({ selectedDate });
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
		console.log({ selectedTime });
		if (selectedTime) {
			// Format the selected time in HH:mm:ss format
			const currentTime = selectedTime.toTimeString().split(" ")[0];
			console.log(currentTime);

			setData((prevData) => ({
				...prevData,
				date: `${data.date.split("T")[0] || ""}T${currentTime}`, // Preserve the date part if available
			}));
		}
	};

	const handleSave = async () => {
		console.log(JSON.stringify(data, null, 2));

		try {
			if (data.type === "EXPENSE") {
				if (data.id) {
					const action = await dispatch(
						editExpense({
							id: data.id,
							categoryId: data.category.id,
							accountId: data.account.id,
							amount: data.amount,
							date: data.date,
						})
					);

					if (editExpense.fulfilled.match(action)) {
						Alert.alert("Success", "Expense edited successfully");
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
							accountId: data.account.id,
							amount: data.amount,
							date: data.date,
						})
					);
					if (createExpense.fulfilled.match(action)) {
						Alert.alert("Success", "Expense created successfully");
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
							amount: data.amount,
							date: data.date,
						})
					);

					if (editIncome.fulfilled.match(action)) {
						Alert.alert("Success", "Income edited successfully");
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
							amount: data.amount,
							date: data.date,
						})
					);
					if (createIncome.fulfilled.match(action)) {
						Alert.alert("Success", "Income created successfully");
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

	return (
		<SafeAreaView style={{ paddingHorizontal: 16, flex: 1 }}>
			<Header
				route={"/home"}
				text={transactionId === "add" ? "Add transaction" : "Edit transaction"}
			/>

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
						style={[theme.fonts.bodyMedium, { color: theme.colors.background }]}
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
						style={[theme.fonts.bodyMedium, { color: theme.colors.background }]}
					>
						Income
					</Text>
				</TouchableOpacity>
			</View>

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
					<View style={{ gap: 2, marginLeft: 15 }}>
						<Text style={[theme.fonts.tinyRegular]}>Amount</Text>
						<TextInput
							placeholder="0"
							value={data.amount}
							onChangeText={(amount) => setData({ ...data, amount })}
							style={{
								// backgroundColor: "red",
								borderBottomWidth: 0,
								width: "100%",
								fontSize: 24,
							}}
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
						<Entypo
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
			</View>
			<Button
				loading={false}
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
