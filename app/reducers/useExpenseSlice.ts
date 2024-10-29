import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
	AccountData,
	addTransaction,
	deleteTransaction,
	updateTransaction,
} from "./useAccountSlice";
import { CategoryData } from "./useCategorySlice";
import axiosInstance from "../services/axios";
import { updateBalance } from "./useUserSlice";

export interface TransactionData {
	id: number;
	category: CategoryData;
	account: number;
	amount: string;
	date: string;
	type: string;
}

export interface TransactionPopulatedData {
	id: number;
	category: CategoryData;
	account: AccountData;
	amount: string;
	date: string;
	type: string;
}

const initialState = {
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
		},
		{ rejectWithValue, dispatch }
	) => {
		try {
			const response = await axiosInstance.post("/expense", data);
			dispatch(addTransaction(response.data));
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
			return response.data; // Assuming the response returns the new category details
		} catch (error: any) {
			return rejectWithValue(
				error.response?.data?.message || "Failed to edit expense"
			);
		}
	}
);

const expenseSlice = createSlice({
	name: "category",
	initialState,
	reducers: {
		logout: (state) => {
			state = initialState;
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
				state.expenses = action.payload; // Assuming the API response directly returns the category data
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

export const { logout } = expenseSlice.actions;
export default expenseSlice.reducer;
