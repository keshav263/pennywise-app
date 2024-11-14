import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../services/axios";

export interface CategoryLimits {
	[categoryId: number]: number; // categoryId is the key, amount is the value
}

export interface BudgetData {
	id: string;
	month: string;
	totalLimit: string;
	categoryLimits: CategoryLimits;
}

const initialState = {
	budgets: [] as BudgetData[],
	status: "idle" as "idle" | "loading" | "succeeded" | "failed",
	isBudgetsFetched: false,
};

export const getAllBudgets = createAsyncThunk(
	"budget/getAllBudgets",
	async (_, { rejectWithValue }) => {
		try {
			const response = await axiosInstance.get("/user/budgets");
			// console.log(response.data);
			return response.data; // Assuming the response returns the new category details
		} catch (error: any) {
			return rejectWithValue(
				error.response?.data?.message || "Failed to create budget"
			);
		}
	}
);

export const deleteBudget = createAsyncThunk(
	"budget/deleteBudget",
	async (
		data: {
			id: string;
		},
		{ rejectWithValue }
	) => {
		try {
			const response = await axiosInstance.delete(`/user/budgets/${data.id}`);
			if (response.status === 200) {
				return { id: data.id }; // Return the id of the deleted budget
			}
			return rejectWithValue("Failed to delete budget");
		} catch (error: any) {
			return rejectWithValue(
				error.response?.data?.message || "Failed to delete budget"
			);
		}
	}
);

export const editBudget = createAsyncThunk(
	"budget/editBudget",
	async (
		data: {
			id: string;
			month: string;
			totalLimit: string;
			categoryLimits: CategoryLimits;
		},
		{ rejectWithValue }
	) => {
		try {
			const response = await axiosInstance.put(
				`/user/budgets/${data.id}`,
				data
			);
			return response.data; // Assuming the response returns the new category details
		} catch (error: any) {
			return rejectWithValue(
				error.response?.data?.message || "Failed to edit budget"
			);
		}
	}
);

export const createBudget = createAsyncThunk(
	"budget/createBudget",
	async (
		data: {
			month: string;
			totalLimit: string;
			categoryLimits: CategoryLimits;
		},
		{ rejectWithValue }
	) => {
		try {
			const response = await axiosInstance.post("/user/budgets", data);
			return response.data; // Assuming the response returns the new category details
		} catch (error: any) {
			return rejectWithValue(
				error.response?.data?.message || "Failed to create budget"
			);
		}
	}
);

const budgetSlice = createSlice({
	name: "budget",
	initialState,
	reducers: {
		logout: (state) => {
			Object.assign(state, initialState);
		},
	},
	extraReducers: (builder) => {
		builder
			.addCase(createBudget.pending, (state) => {
				state.status = "loading";
			})
			.addCase(createBudget.fulfilled, (state, action) => {
				state.status = "succeeded";
				state.budgets.push(action.payload.budget); // Assuming the API response directly returns the category data
			})
			.addCase(createBudget.rejected, (state) => {
				state.status = "failed";
			});

		builder
			.addCase(editBudget.pending, (state) => {
				state.status = "loading";
			})
			.addCase(editBudget.fulfilled, (state, action) => {
				state.status = "succeeded";
				const updatedBudget = action.payload.budget; // Assuming the API response returns the updated category data
				state.budgets = state.budgets.map((budget) =>
					budget.id === updatedBudget.id ? updatedBudget : budget
				);
			})
			.addCase(editBudget.rejected, (state) => {
				state.status = "failed";
			});

		builder
			.addCase(getAllBudgets.pending, (state) => {
				state.status = "loading";
			})
			.addCase(getAllBudgets.fulfilled, (state, action) => {
				state.status = "succeeded";
				state.budgets = action.payload.budgets as BudgetData[];
				state.isBudgetsFetched = true;
			})
			.addCase(getAllBudgets.rejected, (state) => {
				state.status = "failed";
			});

		builder
			.addCase(deleteBudget.pending, (state) => {
				state.status = "loading";
			})
			.addCase(deleteBudget.fulfilled, (state, action) => {
				state.status = "succeeded";
				// Remove the budget from state.budgets if deletion is successful
				state.budgets = state.budgets.filter(
					(budget) => budget.id.toString() !== action.payload.id
				);
			})
			.addCase(deleteBudget.rejected, (state) => {
				state.status = "failed";
			});
	},
});

export const { logout } = budgetSlice.actions;
export default budgetSlice.reducer;
