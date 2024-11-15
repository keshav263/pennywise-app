import {
	Alert,
	StyleSheet,
	Text,
	TextInput,
	TouchableOpacity,
	View,
} from "react-native";
import React, { useEffect, useRef, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "@/ThemeContext";
import DateTimePickerModal from "react-native-modal-datetime-picker";
import { AntDesign, Entypo, FontAwesome } from "@expo/vector-icons";
import { Divider } from "react-native-paper";
import Header from "@/components/Header";
import Button from "@/components/Themed/Button";
import {
	BudgetData,
	CategoryLimits,
	createBudget,
	deleteBudget,
	editBudget,
} from "@/app/reducers/useBudgetSlice";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/app/store";
import { formatDateToMonthYear } from "@/app/services/utils";
import MultiCategorySheet from "@/components/bottom-sheet/multicategory";
import { BottomSheetModal } from "@gorhom/bottom-sheet";
import { router, useLocalSearchParams } from "expo-router";
import MonthYearPicker from "@/components/MonthYearPicker";

export default function index() {
	const { budgetId } = useLocalSearchParams();
	// console.log({ budgetId });
	const { theme } = useTheme();
	const categories = useSelector(
		(state: RootState) => state.category.categories
	);

	const { status } = useSelector((state: RootState) => state.budget);

	const dispatch = useDispatch<AppDispatch>();

	const ref = useRef<BottomSheetModal>(null);
	const budgets = useSelector((state: RootState) => state.budget.budgets);

	const [showDatePicker, setShowDatePicker] = useState(false);
	const [budgetData, setBudgetData] = useState<BudgetData>({
		id: "0", // Ideally this should be generated uniquely
		month: new Date().toISOString().slice(0, 7), // "YYYY-MM" format
		totalLimit: "0",
		categoryLimits: categories.reduce((acc, cat) => {
			acc[parseInt(cat.id)] = 0; // Initialize each category with a limit of 0
			return acc;
		}, {} as CategoryLimits), // Ensures it's an object with categoryId as keys
	});

	useEffect(() => {
		if (budgetId !== "add") {
			const budget = budgets.find((b) => b.id.toString() === budgetId);
			// console.log({ budgets });
			// console.log({ budget });
			if (budget) {
				setBudgetData({
					id: budget.id.toString(),
					categoryLimits: budget.categoryLimits,
					month: budget.month,
					totalLimit: budget.totalLimit.toString(),
				});
			}
		}
	}, [budgetId]);

	const handleConfirmDate = (month: string, year: string) => {
		setBudgetData((prev) => ({
			...prev,
			month: `${year}-${month.padStart(2, "0")}`, // Formats month to ensure two digits
		}));
		setShowDatePicker(false);
	};

	const onDelete = async () => {
		try {
			const action = await dispatch(deleteBudget({ id: budgetId.toString() }));
			if (deleteBudget.fulfilled.match(action)) {
				Alert.alert("Success", "Budget deleted successfully");
				router.replace("/budgets"); // Redirect to budgets after deletion
			} else if (deleteBudget.rejected.match(action)) {
				const errorMessage = action.payload as string;
				Alert.alert("Error", errorMessage || "Something went wrong.");
			} else {
				Alert.alert("Error", "An unexpected error occurred.");
			}
		} catch (error) {
			console.error("Failed to delete budget: ", error);
		}
	};

	const onSave = async () => {
		if (budgetId === "add") {
			// Add new budget

			try {
				const action = await dispatch(
					createBudget({
						month: budgetData.month,
						totalLimit: budgetData.totalLimit,
						categoryLimits: budgetData.categoryLimits,
					})
				);

				if (createBudget.fulfilled.match(action)) {
					Alert.alert("Success", "Budget created successfully");
					router.replace("/budgets");
				} else if (createBudget.rejected.match(action)) {
					const errorMessage = action.payload as string;
					Alert.alert("Error", errorMessage || "Something went wrong.");
				} else {
					Alert.alert("Error", "An unexpected error occurred.");
				}

				// Navigate back or show a success message
				router.back(); // Navigate back to the previous screen
			} catch (error) {
				console.error("Failed to create budget: ", error);
			}
		} else {
			// Edit existing budget
			try {
				const action = await dispatch(
					editBudget({
						id: budgetData.id,
						month: budgetData.month,
						totalLimit: budgetData.totalLimit,
						categoryLimits: budgetData.categoryLimits,
					})
				);
				if (editBudget.fulfilled.match(action)) {
					Alert.alert("Success", "Budget edited successfully");
					router.replace("/user");
				} else if (editBudget.rejected.match(action)) {
					const errorMessage = action.payload as string;
					Alert.alert("Error", errorMessage || "Something went wrong.");
				} else {
					Alert.alert("Error", "An unexpected error occurred.");
				}
				// Navigate back or show a success message
				router.back();
			} catch (error) {
				console.error("Failed to edit budget: ", error);
			}
		}
	};

	return (
		<SafeAreaView style={{ paddingHorizontal: 16, flex: 1 }}>
			<Header
				route={"/budgets"}
				text={budgetId === "add" ? "Add Budget" : "Edit Budget"}
				extremeRightIcon={budgetId !== "add" ? "delete" : undefined} // Conditionally render the icon
				onPressExtremeRight={budgetId !== "add" ? onDelete : undefined} // Conditionally handle onPress
			/>
			<View
				style={{
					backgroundColor: theme.colors.background,
					padding: 14,
					paddingTop: 18,
					borderRadius: 8,
					gap: 10,
					marginTop: 20,
				}}
			>
				<Text style={[theme.fonts.bodyMedium]}>Budget for</Text>
				<View
					style={{
						borderWidth: 1,
						borderColor: theme.colors.lightGreyTint,
						borderRadius: 8,
						padding: 12,
						flexDirection: "row",
						gap: 8,
						alignItems: "center",
					}}
				>
					<View
						style={{
							width: 24,
							alignItems: "center",
							justifyContent: "center",
						}}
					>
						<AntDesign name="calendar" size={24} color="black" />
					</View>
					<View
						style={{
							backgroundColor: theme.colors.lightGreyTint,
							width: 2,
							height: 20,
						}}
					/>
					<TextInput
						value={formatDateToMonthYear(budgetData.month)}
						onFocus={() => setShowDatePicker(true)}
						onPress={() => setShowDatePicker(true)}
						style={{ fontSize: 18, flex: 1 }}
						placeholder="Month, Year"
					/>
				</View>
				<View></View>
			</View>

			<View
				style={{
					backgroundColor: theme.colors.background,
					padding: 14,
					paddingTop: 18,
					borderRadius: 8,
					gap: 10,
					marginTop: 20,
				}}
			>
				<Text style={[theme.fonts.bodyMedium]}>
					What's your total budget limit?
				</Text>
				<View
					style={{
						borderWidth: 1,
						borderColor: theme.colors.lightGreyTint,
						borderRadius: 8,
						padding: 12,
						flexDirection: "row",
						gap: 8,
						alignItems: "center",
					}}
				>
					<View
						style={{
							width: 24,
							alignItems: "center",
							justifyContent: "center",
						}}
					>
						<FontAwesome name="rupee" size={24} color="black" />
					</View>
					<View
						style={{
							backgroundColor: theme.colors.lightGreyTint,
							width: 2,
							height: 20,
						}}
					/>
					<TextInput
						onChangeText={(text) => {
							const numericAmount = text.replace(/[^0-9]/g, "");
							setBudgetData((prev) => ({
								...prev,
								totalLimit: numericAmount,
							}));
						}}
						value={budgetData.totalLimit}
						style={{ fontSize: 18, flex: 1 }}
						placeholder="Enter your limit"
					/>
				</View>
			</View>

			<View
				style={{
					backgroundColor: theme.colors.background,
					padding: 14,
					paddingTop: 18,
					borderRadius: 8,
					gap: 10,
					marginTop: 20,
				}}
			>
				<TouchableOpacity
					style={{
						flexDirection: "row",
						alignItems: "center",
						justifyContent: "space-between",
					}}
					onPress={() => {
						ref.current?.present();
					}}
				>
					<View>
						<Text style={[theme.fonts.bodyMedium]}>Included Categories</Text>
						<Text style={[theme.fonts.tinyRegular, { marginTop: 8 }]}>
							{Object.keys(budgetData.categoryLimits).length} categories
							included in your budget
						</Text>
					</View>
					<Entypo name="chevron-right" size={24} color="black" />
				</TouchableOpacity>
			</View>

			<Button
				loading={status === "loading"}
				text="Save"
				onPress={onSave}
				style={{
					position: "absolute",
					bottom: 30,
					width: "100%",
					left: 16,
					// marginHorizontal: "5%",
				}}
			></Button>

			<MonthYearPicker
				isVisible={showDatePicker}
				onConfirm={handleConfirmDate}
				onCancel={() => setShowDatePicker(false)}
			/>
			<MultiCategorySheet
				data={budgetData}
				setData={setBudgetData}
				bottomSheetModalRef={ref}
			/>
		</SafeAreaView>
	);
}

const styles = StyleSheet.create({});
