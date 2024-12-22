// store/consentSlice.ts

import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface ConsentState {
	consentStatus: boolean;
	isLoading: boolean;
}

const initialState: ConsentState = {
	consentStatus: false, // Default to false until consent is provided
	isLoading: true, // Loading state while determining consent
};

const consentSlice = createSlice({
	name: "consent",
	initialState,
	reducers: {
		setConsentStatus(state, action: PayloadAction<boolean>) {
			state.consentStatus = action.payload;
		},
		setLoadingStatus(state, action: PayloadAction<boolean>) {
			state.isLoading = action.payload;
		},
	},
});

export const { setConsentStatus, setLoadingStatus } = consentSlice.actions;

export default consentSlice.reducer;
