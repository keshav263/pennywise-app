import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import {
	AccountData,
	addTransaction,
	deleteTransaction,
	updateTransaction,
} from "./useAccountSlice";
import { CategoryData } from "./useCategorySlice";
import axiosInstance from "../services/axios";
import { updateBalance } from "./useUserSlice";

export interface GroupedTransactions {
	[key: string]: TransactionData[]; // or TransactionPopulatedData[] if you are storing populated data
}

export interface GroupedTransactionsPopulated {
	[key: string]: TransactionPopulatedData[]; // or TransactionPopulatedData[] if you are storing populated data
}

export interface TransactionData {
	id: number;
	category: CategoryData;
	account: number;
	amount: string;
	date: string;
	type: string;
	direction?: "in" | "out";
	fromAccount?: number; // Optional for transfers
	toAccount?: number;
	notes?: string;
}

export interface TransactionPopulatedData {
	id: number;
	category: CategoryData;
	account: AccountData;
	amount: string;
	date: string;
	type: string;
	notes?: string;
}

const initialState = {
	groupedExpeneses: {} as GroupedTransactions,
	expenses: [] as TransactionData[],
	status: "idle" as "idle" | "loading" | "succeeded" | "failed",
	isExpensesFetched: false,
};

export const deleteExpense = createAsyncThunk(
	"expense/deleteExpense",
	async (
		data: {
			id: number;
		},
		{ rejectWithValue, dispatch, getState }
	) => {
		try {
			const { expenses } = (
				getState() as { expense: { expenses: TransactionData[] } }
			).expense;
			const expenseToDelete = expenses.find(
				(expense) => expense.id === data.id
			);

			if (!expenseToDelete) {
				return rejectWithValue("Expense not found");
			}

			// Make the API call to delete the expense
			const response = await axiosInstance.delete(`/expense/${data.id}`);

			// Dispatch the action to remove the transaction from the account balance
			dispatch(deleteTransaction(expenseToDelete));

			dispatch(removeExpenseFromGroup(data.id));

			return data.id;
		} catch (error: any) {
			return rejectWithValue(
				error.response?.data?.message || "Failed to delete expense"
			);
		}
	}
);

export const createExpense = createAsyncThunk(
	"expense/createExpense",
	async (
		data: {
			categoryId: string;
			accountId: string;
			amount: string;
			date: string;
			notes: string;
		},
		{ rejectWithValue, dispatch }
	) => {
		try {
			const response = await axiosInstance.post("/expense", data);
			dispatch(addTransaction(response.data));
			dispatch(addExpenseToGroup(response.data));
			return response.data; // Assuming the response returns the new category details
		} catch (error: any) {
			return rejectWithValue(
				error.response?.data?.message || "Failed to create expense"
			);
		}
	}
);

export const getAllExpense = createAsyncThunk(
	"expense/getAllExpense",
	async (_, { rejectWithValue, dispatch }) => {
		try {
			const response = await axiosInstance.get("/expense");
			// console.log(JSON.stringify(response.data, null, 2));
			dispatch(groupMonthlyExpenses(response.data));
			return response.data; // Assuming the response returns the new category details
		} catch (error: any) {
			console.log(error);
			return rejectWithValue(
				error.response?.data?.message || "Failed to get expenses"
			);
		}
	}
);

export const editExpense = createAsyncThunk(
	"expense/editExpense",
	async (
		data: {
			id: number;
			categoryId: string;
			accountId: number;
			amount: number;
			date: string;
			notes: string;
		},
		{ rejectWithValue, dispatch, getState }
	) => {
		try {
			const { expenses } = (
				getState() as { expense: { expenses: TransactionData[] } }
			).expense;
			const oldExpense = expenses.find((expense) => expense.id === data.id);

			if (!oldExpense) {
				return rejectWithValue("Old expense not found");
			}
			const response = await axiosInstance.put(`/expense/${data.id}`, data);

			dispatch(
				updateTransaction({
					oldTransaction: oldExpense,
					newTransaction: response.data,
				})
			);

			dispatch(editExpenseInGroup(response.data));

			return response.data; // Assuming the response returns the new category details
		} catch (error: any) {
			return rejectWithValue(
				error.response?.data?.message || "Failed to edit expense"
			);
		}
	}
);

const expenseSlice = createSlice({
	name: "expense",
	initialState,
	reducers: {
		addBulkExpensesInGroup: (
			state,
			action: PayloadAction<TransactionData[]>
		) => {
			action.payload.forEach((expense) => {
				const monthKey = expense.date.slice(0, 7); // Extract the year-month 'yyyy-mm'

				// If the month group doesn't exist yet, initialize it
				if (!state.groupedExpeneses[monthKey]) {
					state.groupedExpeneses[monthKey] = [];
				}

				// Add the expense to the corresponding month group
				state.groupedExpeneses[monthKey].push(expense);
			});
		},

		addBulkExpenses: (state, action: PayloadAction<TransactionData[]>) => {
			console.log("Updating Expenses");
			state.expenses = state.expenses.concat(action.payload);
		},

		logout: (state) => {
			Object.assign(state, initialState);
		},
		editExpenseInGroup: (state, action: PayloadAction<TransactionData>) => {
			const updatedExpense = action.payload;

			// Get the new month key based on the updated date
			const newMonthKey = updatedExpense.date.slice(0, 7);

			// Find the current month group of the expense by matching its ID
			let oldMonthKey: string | null = null;
			let expenseIndex: number | null = null;

			// Iterate through all groups to find where the expense currently belongs
			for (const monthKey in state.groupedExpeneses) {
				expenseIndex = state.groupedExpeneses[monthKey].findIndex(
					(expense) => expense.id === updatedExpense.id
				);

				if (expenseIndex !== -1) {
					oldMonthKey = monthKey; // We found the old group
					break; // No need to continue once we find it
				}
			}

			// If we found the expense in the old group
			if (oldMonthKey) {
				if (oldMonthKey === newMonthKey) {
					// The expense is in the same month, so just update its details
					state.groupedExpeneses[oldMonthKey][expenseIndex!] = updatedExpense;
				} else {
					// The date has changed, so remove the expense from the old group
					state.groupedExpeneses[oldMonthKey].splice(expenseIndex!, 1);

					// If the new month doesn't exist, initialize it
					if (!state.groupedExpeneses[newMonthKey]) {
						state.groupedExpeneses[newMonthKey] = [];
					}

					// Add the updated expense to the new month's group
					state.groupedExpeneses[newMonthKey].push(updatedExpense);
				}
			} else {
				// If no old month is found, just add the expense to the new group
				if (!state.groupedExpeneses[newMonthKey]) {
					state.groupedExpeneses[newMonthKey] = [];
				}
				state.groupedExpeneses[newMonthKey].push(updatedExpense);
			}

			// console.log(
			// 	"Updated groupedExpeneses: ",
			// 	JSON.stringify(state.groupedExpeneses, null, 2)
			// );
		},

		addExpenseToGroup: (state, action: PayloadAction<TransactionData>) => {
			const newExpense = action.payload;
			const monthKey = newExpense.date.slice(0, 7); // Extract the 'yyyy-mm' from the expense date

			// If the month group does not exist yet, initialize it
			if (!state.groupedExpeneses[monthKey]) {
				state.groupedExpeneses[monthKey] = [];
			}

			// Add the new expense to the corresponding month group
			state.groupedExpeneses[monthKey].push(newExpense);

			// console.log(
			// 	"Updated groupedExpeneses: ",
			// 	JSON.stringify(state.groupedExpeneses, null, 2)
			// );
		},

		groupMonthlyExpenses: (state, action: PayloadAction<TransactionData[]>) => {
			state.groupedExpeneses = action.payload.reduce(
				(grouped: GroupedTransactions, expense) => {
					// Extract the year and month as a string 'yyyy-mm'
					const monthKey = expense.date.slice(0, 7);

					// Initialize the array for this month if it doesn't exist
					if (!grouped[monthKey]) {
						grouped[monthKey] = [];
					}

					// Add the expense to the corresponding month group
					grouped[monthKey].push(expense);

					return grouped;
				},
				{} as GroupedTransactions
			);
			// console.log(JSON.stringify(state.groupedExpeneses, null, 2));
		},

		removeExpenseFromGroup: (state, action: PayloadAction<number>) => {
			const expenseId = action.payload;

			// Find the month in which the expense exists
			for (const monthKey in state.groupedExpeneses) {
				const index = state.groupedExpeneses[monthKey].findIndex(
					(expense) => expense.id === expenseId
				);

				if (index !== -1) {
					// Remove the expense from the group
					state.groupedExpeneses[monthKey].splice(index, 1);
					break; // Exit once we have found and removed the expense
				}
			}

			// console.log(
			// 	"Updated groupedExpeneses after deletion: ",
			// 	JSON.stringify(state.groupedExpeneses, null, 2)
			// );
		},
	},
	extraReducers: (builder) => {
		builder
			.addCase(createExpense.pending, (state) => {
				state.status = "loading";
			})
			.addCase(createExpense.fulfilled, (state, action) => {
				state.status = "succeeded";
				state.expenses.push(action.payload); // Assuming the API response directly returns the category data
			})
			.addCase(createExpense.rejected, (state) => {
				state.status = "failed";
			});

		builder
			.addCase(editExpense.pending, (state) => {
				state.status = "loading";
			})
			.addCase(editExpense.fulfilled, (state, action) => {
				state.status = "succeeded";
				const updatedExpense = action.payload; // Assuming the API response returns the updated category data
				state.expenses = state.expenses.map((expense) =>
					expense.id === updatedExpense.id ? updatedExpense : expense
				);
			})
			.addCase(editExpense.rejected, (state) => {
				state.status = "failed";
			});

		builder
			.addCase(getAllExpense.pending, (state) => {
				state.status = "loading";
			})
			.addCase(getAllExpense.fulfilled, (state, action) => {
				state.status = "succeeded";
				state.expenses = action.payload;

				state.isExpensesFetched = true;
			})
			.addCase(getAllExpense.rejected, (state) => {
				state.status = "failed";
			});

		builder
			.addCase(deleteExpense.pending, (state) => {
				state.status = "loading";
			})
			.addCase(deleteExpense.fulfilled, (state, action) => {
				state.status = "succeeded";
				state.expenses = state.expenses.filter(
					(expense) => expense.id !== action.payload
				);
			})
			.addCase(deleteExpense.rejected, (state) => {
				state.status = "failed";
			});
	},
});

export const {
	logout,
	groupMonthlyExpenses,
	addExpenseToGroup,
	editExpenseInGroup,
	removeExpenseFromGroup,
	addBulkExpenses,
	addBulkExpensesInGroup,
} = expenseSlice.actions;
export default expenseSlice.reducer;
