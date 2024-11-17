import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../services/axios";

export interface RecurringExpenseData {
	id: number;
	name: string;
	amount: string;
	categoryId: number;
	accountId: number;
	startDate: string;
	nextOccurrenceDate?: string;
	endDate?: string;
	frequency: string; // e.g., DAILY, WEEKLY, MONTHLY, YEARLY
	notes?: string;
}

// Initial State
const initialState = {
	recurringExpenses: [] as RecurringExpenseData[],
	status: "idle" as "idle" | "loading" | "succeeded" | "failed",
	isRecurringExpensesFetched: false,
};

export const createRecurringExpense = createAsyncThunk(
	"recurringExpense/createRecurringExpense",
	async (
		data: Omit<RecurringExpenseData, "id" | "nextOccurrenceDate">,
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

export const getAllRecurringExpenses = createAsyncThunk(
	"recurringExpense/getAllRecurringExpenses",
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

export const editRecurringExpense = createAsyncThunk(
	"recurringExpense/editRecurringExpense",
	async (data: RecurringExpenseData, { rejectWithValue }) => {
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

export const deleteRecurringExpense = createAsyncThunk(
	"recurringExpense/deleteRecurringExpense",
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
const recurringExpenseSlice = createSlice({
	name: "recurringExpense",
	initialState,
	reducers: {
		logout: (state) => {
			Object.assign(state, initialState);
		},
	},
	extraReducers: (builder) => {
		builder
			// Create
			.addCase(createRecurringExpense.pending, (state) => {
				state.status = "loading";
			})
			.addCase(createRecurringExpense.fulfilled, (state, action) => {
				state.status = "succeeded";
				state.recurringExpenses.push(action.payload);
			})
			.addCase(createRecurringExpense.rejected, (state) => {
				state.status = "failed";
			})

			// Get All
			.addCase(getAllRecurringExpenses.pending, (state) => {
				state.status = "loading";
			})
			.addCase(getAllRecurringExpenses.fulfilled, (state, action) => {
				state.status = "succeeded";
				state.recurringExpenses = action.payload;
				state.isRecurringExpensesFetched = true;
			})
			.addCase(getAllRecurringExpenses.rejected, (state) => {
				state.status = "failed";
			})

			// Edit
			.addCase(editRecurringExpense.pending, (state) => {
				state.status = "loading";
			})
			.addCase(editRecurringExpense.fulfilled, (state, action) => {
				state.status = "succeeded";
				const updatedExpense = action.payload;
				state.recurringExpenses = state.recurringExpenses.map((expense) =>
					expense.id === updatedExpense.id ? updatedExpense : expense
				);
			})
			.addCase(editRecurringExpense.rejected, (state) => {
				state.status = "failed";
			})

			// Delete
			.addCase(deleteRecurringExpense.pending, (state) => {
				state.status = "loading";
			})
			.addCase(deleteRecurringExpense.fulfilled, (state, action) => {
				state.status = "succeeded";
				state.recurringExpenses = state.recurringExpenses.filter(
					(expense) => expense.id !== action.payload
				);
			})
			.addCase(deleteRecurringExpense.rejected, (state) => {
				state.status = "failed";
			});
	},
});

export const { logout } = recurringExpenseSlice.actions;
export default recurringExpenseSlice.reducer;
