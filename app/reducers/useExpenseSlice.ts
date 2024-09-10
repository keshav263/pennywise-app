import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { AccountData } from "./useAccountSlice";
import { CategoryData } from "./useCategorySlice";
import axiosInstance from "../services/axios";
import { updateBalance } from "./useUserSlice";

export interface TransactionData {
	id: string;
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
			dispatch(updateBalance(-response.data.amount));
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
			const totalExpenses = response.data.reduce(
				(acc: number, expense: TransactionData) => acc + expense.amount,
				0
			);

			console.log({ totalExpenses });
			// Update the user's balance based on the total expenses
			dispatch(updateBalance(-totalExpenses));
			return response.data; // Assuming the response returns the new category details
		} catch (error: any) {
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
			id: string;
			categoryId: string;
			accountId: string;
			amount: string;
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
			const oldAmount = oldExpense.amount;
			const response = await axiosInstance.put(`/expense/${data.id}`, data);
			dispatch(updateBalance(parseInt(oldAmount) - response.data.amount));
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
	reducers: {},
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
	},
});

export default expenseSlice.reducer;
