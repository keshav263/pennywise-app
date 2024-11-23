import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import axiosInstance from "../services/axios";
import { TransactionData } from "./useExpenseSlice";

export interface CategorizedTransaction {
	category: CategoryData; // Assuming Category is the interface for categories
	transactions: TransactionData[]; // Array of transactions in this category
	totalAmount: number; // The sum of amounts for this category
}

export interface CategoryData {
	type: string;
	id: string;
	name: string;
	description: string;
	icon: string;
	color: string;
}

const initialState = {
	categories: [] as CategoryData[],
	status: "idle" as "idle" | "loading" | "succeeded" | "failed",
	isCategoriesFetched: false,
};

export const getAllCategory = createAsyncThunk(
	"category/getAllCategory",
	async (_, { rejectWithValue }) => {
		try {
			const response = await axiosInstance.get("/category");
			// console.log(response.data);
			return response.data; // Assuming the response returns the new category details
		} catch (error: any) {
			return rejectWithValue(
				error.response?.data?.message || "Failed to create category"
			);
		}
	}
);

export const editCategory = createAsyncThunk(
	"category/editCategory",
	async (
		data: {
			id: string;
			icon: string;
			name: string;
			description: string;
			color: string;
			type: string;
		},
		{ rejectWithValue }
	) => {
		try {
			const response = await axiosInstance.put(`/category/${data.id}`, data);
			return response.data; // Assuming the response returns the new category details
		} catch (error: any) {
			return rejectWithValue(
				error.response?.data?.message || "Failed to edit category"
			);
		}
	}
);

export const createCategory = createAsyncThunk(
	"category/createCategory",
	async (
		data: {
			icon: string;
			name: string;
			description: string;
			color: string;
			type: string;
		},
		{ rejectWithValue }
	) => {
		try {
			const response = await axiosInstance.post("/category", data);
			return response.data; // Assuming the response returns the new category details
		} catch (error: any) {
			return rejectWithValue(
				error.response?.data?.message || "Failed to create category"
			);
		}
	}
);

const categorySlice = createSlice({
	name: "category",
	initialState,
	reducers: {
		logout: (state) => {
			Object.assign(state, initialState);
		},
		setCategories: (state, action: PayloadAction<CategoryData[]>) => {
			state.categories = action.payload;
		},
	},
	extraReducers: (builder) => {
		builder
			.addCase(createCategory.pending, (state) => {
				state.status = "loading";
			})
			.addCase(createCategory.fulfilled, (state, action) => {
				state.status = "succeeded";
				state.categories.push(action.payload.category); // Assuming the API response directly returns the category data
			})
			.addCase(createCategory.rejected, (state) => {
				state.status = "failed";
			});

		builder
			.addCase(editCategory.pending, (state) => {
				state.status = "loading";
			})
			.addCase(editCategory.fulfilled, (state, action) => {
				state.status = "succeeded";
				const updatedCategory = action.payload.category; // Assuming the API response returns the updated category data
				state.categories = state.categories.map((category) =>
					category.id === updatedCategory.id ? updatedCategory : category
				);
			})
			.addCase(editCategory.rejected, (state) => {
				state.status = "failed";
			});

		builder
			.addCase(getAllCategory.pending, (state) => {
				state.status = "loading";
			})
			.addCase(getAllCategory.fulfilled, (state, action) => {
				state.status = "succeeded";
				state.categories = action.payload.allCategories;
				state.isCategoriesFetched = true;
			})
			.addCase(getAllCategory.rejected, (state) => {
				state.status = "failed";
			});
	},
});

export const { logout, setCategories } = categorySlice.actions;
export default categorySlice.reducer;
