import AsyncStorage from "@react-native-async-storage/async-storage";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface SettingsData {
	currency: string;
	isInitialized: boolean;
}

const initialState: SettingsData = {
	currency: "INR",
	isInitialized: false,
};

// Async thunk to initialize the currency from AsyncStorage
export const initializeCurrency = createAsyncThunk(
	"settings/initializeCurrency",
	async () => {
		const currency = await AsyncStorage.getItem("user_currency");
		return currency || "INR"; // Default to "INR" if no currency is stored
	}
);

const settingsSlice = createSlice({
	name: "settings",
	initialState,
	reducers: {
		// Action to update the currency
		changeCurrency: (state, action: PayloadAction<string>) => {
			state.currency = action.payload;
			AsyncStorage.setItem("user_currency", action.payload);
		},
		logout: (state) => {
			Object.assign(state, initialState);
		},
	},
	extraReducers: (builder) => {
		builder.addCase(initializeCurrency.fulfilled, (state, action) => {
			state.currency = action.payload;
			state.isInitialized = true; // Mark currency as initialized
		});
	},
});

// Export actions
export const { changeCurrency, logout } = settingsSlice.actions;

// Export reducer
export default settingsSlice.reducer;
