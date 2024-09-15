import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import axiosInstance from "../services/axios";
import { TransactionData } from "./useExpenseSlice";

export interface AccountData {
	id: number;
	name: string;
	balance: number;
	linkedPaymentModes: string[];
}

const initialState = {
	accounts: [] as AccountData[],
	status: "idle" as "idle" | "loading" | "succeeded" | "failed",
	isAccountsFetched: false,
};

export const deleteAccount = createAsyncThunk(
	"account/deleteAccount",
	async (
		data: {
			id: string;
		},
		{ rejectWithValue }
	) => {
		try {
			const response = await axiosInstance.delete(`/user/accounts/${data.id}`);
			return data.id; // Assuming the response returns the new category details
		} catch (error: any) {
			return rejectWithValue(
				error.response?.data?.message || "Failed to delete account"
			);
		}
	}
);

export const createAccount = createAsyncThunk(
	"account/createAccount",
	async (
		data: {
			name: string;
			balance: string;
			linkedPaymentModes: string[];
		},
		{ rejectWithValue }
	) => {
		try {
			const response = await axiosInstance.post("/user/accounts", data);
			return response.data; // Assuming the response returns the new category details
		} catch (error: any) {
			return rejectWithValue(
				error.response?.data?.message || "Failed to create account"
			);
		}
	}
);

export const editAccount = createAsyncThunk(
	"account/editAccount",
	async (
		data: {
			id: string;
			name: string;
			balance: string;
			linkedPaymentModes: string[];
		},
		{ rejectWithValue }
	) => {
		try {
			const response = await axiosInstance.put(
				`/user/accounts/${data.id}`,
				data
			);
			return response.data; // Assuming the response returns the new category details
		} catch (error: any) {
			return rejectWithValue(
				error.response?.data?.message || "Failed to edit account"
			);
		}
	}
);

export const getAllAccounts = createAsyncThunk(
	"account/getAllAccounts",
	async (_, { rejectWithValue }) => {
		try {
			const response = await axiosInstance.get("/user/accounts");
			console.log(response.data);
			return response.data; // Assuming the response returns the new category details
		} catch (error: any) {
			return rejectWithValue(
				error.response?.data?.message || "Failed to create category"
			);
		}
	}
);

const accountSlice = createSlice({
	name: "account",
	initialState,
	reducers: {
		setAccounts: (state, action: PayloadAction<AccountData[]>) => {
			state.accounts = action.payload;
		},
		addTransaction: (state, action: PayloadAction<TransactionData>) => {
			const { account, amount, type } = action.payload;
			const acc = state.accounts.find((acc) => acc.id === account);
			if (acc) {
				acc.balance += type === "INCOME" ? amount : -amount;
			}
			console.log({ acc });
		},
		updateTransaction: (
			state,
			action: PayloadAction<{
				oldTransaction: TransactionData;
				newTransaction: TransactionData;
			}>
		) => {
			const { oldTransaction, newTransaction } = action.payload;
			const oldAccount = state.accounts.find(
				(acc) => acc.id === oldTransaction.account
			);
			const newAccount = state.accounts.find(
				(acc) => acc.id === newTransaction.account
			);
			if (oldAccount) {
				oldAccount.balance -=
					oldTransaction.type === "INCOME"
						? oldTransaction.amount
						: -oldTransaction.amount;
			}
			if (newAccount) {
				newAccount.balance +=
					newTransaction.type === "INCOME"
						? newTransaction.amount
						: -newTransaction.amount;
			}
		},
		deleteTransaction: (state, action: PayloadAction<TransactionData>) => {
			const { account, amount, type } = action.payload;
			const acc = state.accounts.find((acc) => acc.id === account);
			if (acc) {
				acc.balance += type === "income" ? -amount : amount;
			}
		},
		logout: (state) => {
			state = initialState;
		},
	},
	extraReducers: (builder) => {
		builder
			.addCase(createAccount.pending, (state) => {
				state.status = "loading";
			})
			.addCase(createAccount.fulfilled, (state, action) => {
				state.status = "succeeded";
				state.accounts.push(action.payload.account); // Assuming the API response directly returns the category data
			})
			.addCase(createAccount.rejected, (state) => {
				state.status = "failed";
			});

		builder
			.addCase(editAccount.pending, (state) => {
				state.status = "loading";
			})
			.addCase(editAccount.fulfilled, (state, action) => {
				state.status = "succeeded";
				const updatedAccount = action.payload.account; // Assuming the API response returns the updated category data
				state.accounts = state.accounts.map((account) =>
					account.id === updatedAccount.id ? updatedAccount : account
				);
			})
			.addCase(editAccount.rejected, (state) => {
				state.status = "failed";
			});

		builder
			.addCase(deleteAccount.pending, (state) => {
				state.status = "loading";
			})
			.addCase(deleteAccount.fulfilled, (state, action) => {
				state.status = "succeeded";
				state.accounts = state.accounts.filter(
					(account) => account.id !== action.payload
				);
			})
			.addCase(deleteAccount.rejected, (state) => {
				state.status = "failed";
			});

		builder
			.addCase(getAllAccounts.pending, (state) => {
				state.status = "loading";
			})
			.addCase(getAllAccounts.fulfilled, (state, action) => {
				state.status = "succeeded";
				state.accounts = action.payload.allAccounts;
				state.isAccountsFetched = true; // Assuming the API response directly returns the account data
			})
			.addCase(getAllAccounts.rejected, (state) => {
				state.status = "failed";
			});
	},
});

export const {
	setAccounts,
	addTransaction,
	deleteTransaction,
	updateTransaction,
	logout,
} = accountSlice.actions;
export default accountSlice.reducer;
