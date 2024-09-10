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
	incomes: [] as TransactionData[],
	status: "idle" as "idle" | "loading" | "succeeded" | "failed",
	isIncomesFetched: false,
};

export const createIncome = createAsyncThunk(
	"income/createIncome",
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
			const response = await axiosInstance.post("/income", data);
			dispatch(updateBalance(response.data.amount));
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

			console.log({ totalIncomes });
			// Update the user's balance based on the total incomes
			dispatch(updateBalance(+totalIncomes));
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
			id: string;
			categoryId: string;
			accountId: string;
			amount: string;
			date: string;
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

			const oldAmount = oldIncome.amount;

			const response = await axiosInstance.put(`/income/${data.id}`, data);
			dispatch(updateBalance(-parseInt(oldAmount) + response.data.amount));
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
	reducers: {},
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
	},
});

export default incomeSlice.reducer;
