import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import axiosInstance from "../services/axios";
import { TransactionData } from "./useExpenseSlice";

export interface AccountData {
	id: number;
	name: string;
	balance: string;
	linkedPaymentModes: string[];
}

export interface AccountTransferData {
	id: number;
	notes: string;
	amount: string;
	fromAccountId: number;
	toAccountId: number;
	date: string;
}

const initialState = {
	accounts: [] as AccountData[],
	accountTransfers: [] as AccountTransferData[],
	status: "idle" as "idle" | "loading" | "succeeded" | "failed",
	isAccountsFetched: false,
	isAccountTransfersFetched: false,
};

export const getAllAccountTransfers = createAsyncThunk(
	"account/getAllAccountTransfers",
	async (_, { rejectWithValue }) => {
		try {
			const response = await axiosInstance.get("/user/accounts/transfers");

			return response.data; // Assuming the response returns the new category details
		} catch (error: any) {
			return rejectWithValue(
				error.response?.data?.message || "Failed to get all the transfers"
			);
		}
	}
);

export const createAccountTransfer = createAsyncThunk(
	"account/createAccountTransfer",
	async (
		data: {
			notes: string;
			amount: string;
			fromAccountId: number;
			toAccountId: number;
		},
		{ rejectWithValue, dispatch }
	) => {
		try {
			const response = await axiosInstance.post(
				"/user/accounts/transfers",
				data
			);
			dispatch(updateAccountBalanceOnTransfer(response.data));
			return response.data; // Assuming the response returns the new category details
		} catch (error: any) {
			return rejectWithValue(
				error.response?.data?.message || "Failed to create account transfer"
			);
		}
	}
);

export const deleteAccount = createAsyncThunk(
	"account/deleteAccount",
	async (
		data: {
			id: number;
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
			balance: number;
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
			id: number;
			name: string;
			balance: number;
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
			// console.log(response.data);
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
		updateAccountBalance: (state, action: PayloadAction<AccountData>) => {
			console.log("Updating Balance");
			const { id, balance } = action.payload;

			const acc = state.accounts.find(
				(acc) => acc.id.toString() === id.toString()
			);
			if (acc) {
				acc.balance = balance.toString();
			}
		},

		updateAccountBalanceOnTransfer: (
			state,
			action: PayloadAction<AccountTransferData>
		) => {
			const { fromAccountId, toAccountId, amount } = action.payload;

			const fromAcc = state.accounts.find((acc) => acc.id === fromAccountId);
			const toAcc = state.accounts.find((acc) => acc.id === toAccountId);

			if (fromAcc && toAcc) {
				// Convert balance and amount to numbers for arithmetic
				const balance = Number(fromAcc.balance) || 0;
				const toBalance = Number(toAcc.balance) || 0;
				const transactionAmount = Number(amount) || 0;

				// Perform the arithmetic operation
				fromAcc.balance = (balance - transactionAmount).toString(); // Convert back to string
				toAcc.balance = (toBalance + transactionAmount).toString(); // Convert back to string
			}
		},

		setAccounts: (state, action: PayloadAction<AccountData[]>) => {
			state.accounts = action.payload;
		},
		addTransaction: (state, action: PayloadAction<TransactionData>) => {
			const { account, amount, type } = action.payload;
			const acc = state.accounts.find((acc) => acc.id === account);
			if (acc) {
				// Convert balance and amount to numbers for arithmetic
				const balance = Number(acc.balance) || 0;
				const transactionAmount = Number(amount) || 0;

				// Perform the arithmetic operation
				acc.balance = (
					balance + (type === "INCOME" ? transactionAmount : -transactionAmount)
				).toString(); // Convert back to string
			}
			// console.log({ acc });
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
				const currentBalance = Number(oldAccount.balance) || 0;
				const transactionAmount = Number(oldTransaction.amount) || 0;

				// Update the old account balance and convert back to string
				oldAccount.balance = (
					currentBalance -
					(oldTransaction.type === "INCOME"
						? transactionAmount
						: -transactionAmount)
				).toString();
			}

			if (newAccount) {
				const currentBalance = Number(newAccount.balance) || 0;
				const transactionAmount = Number(newTransaction.amount) || 0;

				// Update the new account balance and convert back to string
				newAccount.balance = (
					currentBalance +
					(newTransaction.type === "INCOME"
						? transactionAmount
						: -transactionAmount)
				).toString();
			}
		},
		deleteTransaction: (state, action: PayloadAction<TransactionData>) => {
			const { account, amount, type } = action.payload;
			const acc = state.accounts.find((acc) => acc.id === account);
			if (acc) {
				// Convert balance and amount to numbers for arithmetic
				const balance = Number(acc.balance) || 0;
				const transactionAmount = Number(amount) || 0;

				// Adjust balance after transaction and convert back to string
				acc.balance = (
					balance + (type === "INCOME" ? -transactionAmount : transactionAmount)
				).toString();
			}
		},
		logout: (state) => {
			Object.assign(state, initialState);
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
			.addCase(createAccountTransfer.pending, (state) => {
				state.status = "loading";
			})
			.addCase(createAccountTransfer.fulfilled, (state, action) => {
				state.status = "succeeded";
				state.accountTransfers.push(action.payload);
			})
			.addCase(createAccountTransfer.rejected, (state) => {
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

		builder
			.addCase(getAllAccountTransfers.pending, (state) => {
				state.status = "loading";
			})
			.addCase(getAllAccountTransfers.fulfilled, (state, action) => {
				state.status = "succeeded";
				state.accountTransfers = action.payload;
				state.isAccountTransfersFetched = true; // Assuming the API response directly returns the account data
			})
			.addCase(getAllAccountTransfers.rejected, (state) => {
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
	updateAccountBalanceOnTransfer,
	updateAccountBalance,
} = accountSlice.actions;
export default accountSlice.reducer;
