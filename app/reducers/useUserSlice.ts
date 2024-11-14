import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { createExpense, editExpense } from "./useExpenseSlice";

export interface UserData {
	balance: number;
}

const initialState: UserData = {
	balance: 0,
};

const userSlice = createSlice({
	name: "user",
	initialState,
	reducers: {
		updateBalance: (state, action: PayloadAction<number>) => {
			state.balance += action.payload;
		},
		logout: (state) => {
			Object.assign(state, initialState);
		},
	},
	extraReducers: (builder) => {},
});

export const { updateBalance, logout } = userSlice.actions;
export default userSlice.reducer;
