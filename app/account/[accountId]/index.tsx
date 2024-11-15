import { View, Text, Alert, FlatList, StyleSheet } from "react-native";
import React, { useEffect, useMemo, useRef, useState } from "react";
import Header from "@/components/Header";
import { router, useLocalSearchParams } from "expo-router";
import { useTheme } from "@/ThemeContext";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/app/store";
import { AccountData, deleteAccount } from "@/app/reducers/useAccountSlice";
import { SafeAreaView } from "react-native-safe-area-context";
import AccountSheet from "@/components/bottom-sheet/account";
import { BottomSheetModal } from "@gorhom/bottom-sheet";
import { TransactionData } from "@/app/reducers/useExpenseSlice";
import IncomeItem from "@/components/IncomeItem";
import TransactionItem from "@/components/TransactionItem";
import { formatBalance } from "@/app/services/utils";

export default function Index() {
	const { accountId } = useLocalSearchParams();
	const { theme } = useTheme();
	const { accounts, status, accountTransfers } = useSelector(
		(state: RootState) => state.account
	);
	const { expenses } = useSelector((state: RootState) => state.expense);
	const { incomes } = useSelector((state: RootState) => state.income);
	const bottomSheetModalRef = useRef<BottomSheetModal>(null);
	const dispatch = useDispatch<AppDispatch>();

	const [transactions, setTransactions] = useState<TransactionData[]>([]);
	const [data, setData] = useState<AccountData>({
		id: 0,
		balance: "",
		linkedPaymentModes: [],
		name: "",
	});

	console.log({ accountTransfers });

	const combinedTransactions = useMemo(() => {
		const filteredTransfers = accountTransfers
			.filter(
				(txn) =>
					txn.fromAccountId.toString() === accountId ||
					txn.toAccountId.toString() === accountId
			)
			.map((txn) => ({
				...txn,
				category: {
					type: "transfer",
					id: "transfer-category",
					name: "Transfer",
					description: "Account transfer",
					icon: "swap", // Ant Design icon for swap (transfer)
					color: "#2f74c0", // Example color for transfer category
				},
				account: txn.fromAccountId,
				amount: txn.amount,
				type: "TRANSFER", // Indicate the type of transaction
				direction:
					txn.toAccountId.toString() === accountId
						? "in"
						: ("out" as "in" | "out"), // Incoming or outgoing transfer
			}));

		console.log({ filteredTransfers });

		const filteredExpenses = expenses.filter(
			(expense) => expense.account.toString() === accountId
		);
		const filteredIncomes = incomes.filter(
			(income) => income.account.toString() === accountId
		);

		return [...filteredExpenses, ...filteredIncomes, ...filteredTransfers].sort(
			(a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
		);
	}, [expenses, incomes, accountId, accountTransfers]);

	useEffect(() => {
		setTransactions(combinedTransactions);
	}, [combinedTransactions]);

	useEffect(() => {
		if (accountId) {
			if (accounts.length === 0 || accountId === "add") {
				// console.log("Accounts are not yet loaded.");
				return;
			}

			const category = accounts.find(
				(c: AccountData) => c.id.toString() === accountId
			);
			setData({
				id: category?.id || 0,
				balance: category?.balance || "",
				linkedPaymentModes: category?.linkedPaymentModes || [],
				name: category?.name || "",
			});
		}
	}, [accountId, accounts]);

	const handleDelete = async () => {
		try {
			if (incomes.some((inc: TransactionData) => inc.account === data.id)) {
				Alert.alert(
					"Something went wrong",
					"Cannot delete account. It has associated incomes."
				);
				return;
			}

			if (expenses.some((inc: TransactionData) => inc.account === data.id)) {
				Alert.alert(
					"Something went wrong",
					"Cannot delete account. It has associated incomes."
				);
				return;
			}

			const action = await dispatch(deleteAccount({ id: data.id }));

			if (deleteAccount.fulfilled.match(action)) {
				router.replace("/user");
			} else {
				Alert.alert("Error", "Failed to delete account");
			}
		} catch (error) {
			Alert.alert("Error", "Failed to delete account");
		}
	};

	const renderHeader = () => (
		<View style={styles.headerContainer}>
			<Text style={theme.fonts.captionMedium}>Available Balance</Text>
			<Text style={theme.fonts.smallTitleRegular}>
				{formatBalance(parseFloat(data.balance || "0"))}
			</Text>
			<Text style={theme.fonts.tinyRegular}>
				Incorrect balance?{" "}
				<Text
					onPress={() => {
						bottomSheetModalRef.current?.present();
					}}
					style={[theme.fonts.tinyMedium, { color: theme.colors.primary }]}
				>
					Edit
				</Text>{" "}
			</Text>
		</View>
	);

	const renderEmptyList = () => (
		<View style={styles.emptyContainer}>
			<Text style={styles.emptyText}>No transactions made</Text>
		</View>
	);

	return (
		<SafeAreaView style={{ paddingHorizontal: 16, height: "100%" }}>
			<Header
				text={data.name}
				rightIcon="edit"
				onPress={() => {
					bottomSheetModalRef.current?.present();
				}}
				{...(data.name !== "Cash" && {
					extremeRightIcon: "delete",
					onPressExtremeRight: () => {
						handleDelete();
					},
					extremeRightLoading: status === "loading",
				})}
			/>
			<FlatList
				ListHeaderComponent={renderHeader}
				ListEmptyComponent={renderEmptyList}
				data={transactions}
				showsVerticalScrollIndicator={false}
				contentContainerStyle={styles.flatListContentContainer}
				keyExtractor={(item) => item.id.toString() + item.type}
				renderItem={({ item }) => <TransactionItem item={item} />}
			/>
			<AccountSheet
				id={data.id.toString()}
				bottomSheetModalRef={bottomSheetModalRef}
			/>
		</SafeAreaView>
	);
}

const styles = StyleSheet.create({
	headerContainer: {
		marginTop: 30,
		gap: 8,
		flex: 1,
	},
	emptyContainer: {
		flex: 1,
		justifyContent: "center",
		alignItems: "center",
		backgroundColor: "white",
		padding: 20,
	},
	emptyText: {
		color: "gray",
		fontSize: 16,
	},
	flatListContentContainer: {
		gap: 12,
		marginTop: 12,
	},
});
