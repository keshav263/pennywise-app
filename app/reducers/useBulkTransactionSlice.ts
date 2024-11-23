import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../services/axios";
import { updateAccountBalance } from "./useAccountSlice";
import { setCategories } from "./useCategorySlice";
import { addBulkExpenses, addBulkExpensesInGroup } from "./useExpenseSlice";
import { addBulkIncomes } from "./useIncomeSlice";

// Initial State
const initialState = {
	status: "idle" as "idle" | "loading" | "succeeded" | "failed",
};

export const createBulkTransaction = createAsyncThunk(
	"bulkTransaction/createBulkTransaction",
	async (
		data: { file: File; accountId: number },
		{ rejectWithValue, dispatch }
	) => {
		try {
			const formData = new FormData();
			formData.append("file", data.file);
			formData.append("accountId", data.accountId.toString());
			const response = await axiosInstance.post("/smart-upload", formData, {
				headers: {
					"Content-Type": "multipart/form-data",
				},
				transformRequest: (formData) => formData,
			});

			console.log(response.data);
			dispatch(updateAccountBalance(response.data.accountResponse));
			dispatch(setCategories(response.data.categoryResponses));
			dispatch(addBulkExpenses(response.data.expenseResponses));
			dispatch(addBulkExpensesInGroup(response.data.expenseResponses));
			dispatch(addBulkIncomes(response.data.incomeResponses));

			return response.data;
		} catch (error: any) {
			console.log(error);
			return rejectWithValue(
				error.response?.data?.message || "Failed to create bulk transaction"
			);
		}
	}
);

// Slice
const bulkTransaction = createSlice({
	name: "bulkTransaction",
	initialState,
	reducers: {
		logout: (state) => {
			Object.assign(state, initialState);
		},
	},
	extraReducers: (builder) => {
		builder
			// Create
			.addCase(createBulkTransaction.pending, (state) => {
				state.status = "loading";
			})
			.addCase(createBulkTransaction.fulfilled, (state, action) => {
				state.status = "succeeded";
			})
			.addCase(createBulkTransaction.rejected, (state) => {
				state.status = "failed";
			});
	},
});

export const { logout } = bulkTransaction.actions;
export default bulkTransaction.reducer;
