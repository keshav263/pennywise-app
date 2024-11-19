import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../services/axios";

export interface RecurringTransactionData {
	id: number;
	name: string;
	amount: string;
	categoryId: number;
	accountId: number;
	startDate: string;
	nextOccurrenceDate?: string;
	endDate?: string;
	frequency: "DAILY" | "WEEKLY" | "MONTHLY" | "YEARLY"; // Restricts frequency to specific values
	notes?: string;
	type: "EXPENSE" | "INCOME"; // Restricts type to either EXPENSE or INCOME
}

// Initial State
const initialState = {
	recurringTransactions: [] as RecurringTransactionData[],
	status: "idle" as "idle" | "loading" | "succeeded" | "failed",
	isRecurringTransactionsFetched: false,
};

export const createRecurringTransaction = createAsyncThunk(
	"recurringExpense/createRecurringTransaction",
	async (
		data: Omit<RecurringTransactionData, "id" | "nextOccurrenceDate">,
		{ rejectWithValue }
	) => {
		try {
			const response = await axiosInstance.post("/recurring-expense", data);
			return response.data;
		} catch (error: any) {
			return rejectWithValue(
				error.response?.data?.message || "Failed to create recurring expense"
			);
		}
	}
);

export const getAllRecurringTransaction = createAsyncThunk(
	"recurringExpense/getAllRecurringTransaction",
	async (_, { rejectWithValue }) => {
		try {
			const response = await axiosInstance.get("/recurring-expense");
			console.log(JSON.stringify(response.data, null, 2));
			return response.data;
		} catch (error: any) {
			return rejectWithValue(
				error.response?.data?.message || "Failed to fetch recurring expenses"
			);
		}
	}
);

export const editRecurringTransaction = createAsyncThunk(
	"recurringExpense/editRecurringTransaction",
	async (data: RecurringTransactionData, { rejectWithValue }) => {
		try {
			const response = await axiosInstance.put(
				`/recurring-expense/${data.id}`,
				data
			);
			return response.data;
		} catch (error: any) {
			return rejectWithValue(
				error.response?.data?.message || "Failed to edit recurring expense"
			);
		}
	}
);

export const deleteRecurringTransaction = createAsyncThunk(
	"recurringExpense/deleteRecurringTransaction",
	async (id: number, { rejectWithValue }) => {
		try {
			await axiosInstance.delete(`/recurring-expense/${id}`);
			return id;
		} catch (error: any) {
			return rejectWithValue(
				error.response?.data?.message || "Failed to delete recurring expense"
			);
		}
	}
);

// Slice
const recurringTransaction = createSlice({
	name: "recurringTransaction",
	initialState,
	reducers: {
		logout: (state) => {
			Object.assign(state, initialState);
		},
	},
	extraReducers: (builder) => {
		builder
			// Create
			.addCase(createRecurringTransaction.pending, (state) => {
				state.status = "loading";
			})
			.addCase(createRecurringTransaction.fulfilled, (state, action) => {
				state.status = "succeeded";
				state.recurringTransactions.push(action.payload);
			})
			.addCase(createRecurringTransaction.rejected, (state) => {
				state.status = "failed";
			})

			// Get All
			.addCase(getAllRecurringTransaction.pending, (state) => {
				state.status = "loading";
			})
			.addCase(getAllRecurringTransaction.fulfilled, (state, action) => {
				state.status = "succeeded";
				state.recurringTransactions = action.payload;
				state.isRecurringTransactionsFetched = true;
			})
			.addCase(getAllRecurringTransaction.rejected, (state) => {
				state.status = "failed";
			})

			// Edit
			.addCase(editRecurringTransaction.pending, (state) => {
				state.status = "loading";
			})
			.addCase(editRecurringTransaction.fulfilled, (state, action) => {
				state.status = "succeeded";
				const updatedExpense = action.payload;
				state.recurringTransactions = state.recurringTransactions.map(
					(expense) =>
						expense.id === updatedExpense.id ? updatedExpense : expense
				);
			})
			.addCase(editRecurringTransaction.rejected, (state) => {
				state.status = "failed";
			})

			// Delete
			.addCase(deleteRecurringTransaction.pending, (state) => {
				state.status = "loading";
			})
			.addCase(deleteRecurringTransaction.fulfilled, (state, action) => {
				state.status = "succeeded";
				state.recurringTransactions = state.recurringTransactions.filter(
					(expense) => expense.id !== action.payload
				);
			})
			.addCase(deleteRecurringTransaction.rejected, (state) => {
				state.status = "failed";
			});
	},
});

export const { logout } = recurringTransaction.actions;
export default recurringTransaction.reducer;
