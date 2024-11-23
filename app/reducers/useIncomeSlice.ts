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
import { TransactionData } from "./useExpenseSlice";

const initialState = {
	incomes: [] as TransactionData[],
	status: "idle" as "idle" | "loading" | "succeeded" | "failed",
	isIncomesFetched: false,
};

export const deleteIncome = createAsyncThunk(
	"expense/deleteIncome",
	async (
		data: {
			id: number;
		},
		{ rejectWithValue, dispatch, getState }
	) => {
		try {
			const { incomes } = (
				getState() as { income: { incomes: TransactionData[] } }
			).income;
			const incomeToDelete = incomes.find((income) => income.id === data.id);

			if (!incomeToDelete) {
				return rejectWithValue("Income not found");
			}

			// Make the API call to delete the income
			const response = await axiosInstance.delete(`/income/${data.id}`);

			// Dispatch the action to remove the transaction from the account balance
			dispatch(deleteTransaction(incomeToDelete));

			return data.id;
		} catch (error: any) {
			return rejectWithValue(
				error.response?.data?.message || "Failed to delete income"
			);
		}
	}
);

export const createIncome = createAsyncThunk(
	"income/createIncome",
	async (
		data: {
			categoryId: string;
			accountId: number;
			amount: number;
			date: string;
			notes: string;
		},
		{ rejectWithValue, dispatch }
	) => {
		try {
			const response = await axiosInstance.post("/income", data);
			dispatch(addTransaction(response.data));

			return response.data; // Assuming the response returns the new category details
		} catch (error: any) {
			return rejectWithValue(
				error.response?.data?.message || "Failed to create income"
			);
		}
	}
);

export const getAllIncome = createAsyncThunk(
	"income/getAllIncome",
	async (_, { rejectWithValue, dispatch }) => {
		try {
			const response = await axiosInstance.get("/income");
			const totalIncomes = response.data.reduce(
				(acc: number, income: TransactionData) => acc + income.amount,
				0
			);

			// console.log({ totalIncomes });
			return response.data; // Assuming the response returns the new category details
		} catch (error: any) {
			return rejectWithValue(
				error.response?.data?.message || "Failed to get incomes"
			);
		}
	}
);

export const editIncome = createAsyncThunk(
	"income/editIncome",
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
			const { incomes } = (
				getState() as { income: { incomes: TransactionData[] } }
			).income;
			const oldIncome = incomes.find((income) => income.id === data.id);

			if (!oldIncome) {
				return rejectWithValue("Old income not found");
			}

			const response = await axiosInstance.put(`/income/${data.id}`, data);
			dispatch(
				updateTransaction({
					oldTransaction: oldIncome,
					newTransaction: response.data,
				})
			);
			return response.data; // Assuming the response returns the new category details
		} catch (error: any) {
			return rejectWithValue(
				error.response?.data?.message || "Failed to edit income"
			);
		}
	}
);

const incomeSlice = createSlice({
	name: "income",
	initialState,
	reducers: {
		logout: (state) => {
			Object.assign(state, initialState);
		},
		addBulkIncomes: (state, action: PayloadAction<TransactionData[]>) => {
			console.log("Updating Incomes");
			state.incomes = state.incomes.concat(action.payload);
		},
	},
	extraReducers: (builder) => {
		builder
			.addCase(createIncome.pending, (state) => {
				state.status = "loading";
			})
			.addCase(createIncome.fulfilled, (state, action) => {
				state.status = "succeeded";
				state.incomes.push(action.payload); // Assuming the API response directly returns the category data
			})
			.addCase(createIncome.rejected, (state) => {
				state.status = "failed";
			});

		builder
			.addCase(editIncome.pending, (state) => {
				state.status = "loading";
			})
			.addCase(editIncome.fulfilled, (state, action) => {
				state.status = "succeeded";
				const updatedIncome = action.payload; // Assuming the API response returns the updated category data
				state.incomes = state.incomes.map((income) =>
					income.id === updatedIncome.id ? updatedIncome : income
				);
			})
			.addCase(editIncome.rejected, (state) => {
				state.status = "failed";
			});

		builder
			.addCase(getAllIncome.pending, (state) => {
				state.status = "loading";
			})
			.addCase(getAllIncome.fulfilled, (state, action) => {
				state.status = "succeeded";
				state.incomes = action.payload;
				state.isIncomesFetched = true;
			})
			.addCase(getAllIncome.rejected, (state) => {
				state.status = "failed";
			});

		builder
			.addCase(deleteIncome.pending, (state) => {
				state.status = "loading";
			})
			.addCase(deleteIncome.fulfilled, (state, action) => {
				state.status = "succeeded";
				state.incomes = state.incomes.filter(
					(income) => income.id !== action.payload
				);
			})
			.addCase(deleteIncome.rejected, (state) => {
				state.status = "failed";
			});
	},
});

export const { logout, addBulkIncomes } = incomeSlice.actions;
export default incomeSlice.reducer;
