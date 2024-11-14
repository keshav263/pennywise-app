import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import axiosInstance from "../services/axios";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { getAllCategory } from "./useCategorySlice";

export interface UserState {
	firstName: string;
	lastName: string;
	email: string;
	displayPicture: string;
	emailVerified: boolean;
}

const initialState = {
	firstName: "",
	lastName: "",
	token: "",
	email: "",
	displayPicture: "",
	status: "idle",
	isUserDetailsFetched: false,
	emailVerified: false,
};

export const uploadProfilePicture = createAsyncThunk(
	"user/uploadProfilePicture",
	async (file: File, thunkAPI) => {
		try {
			const formData = new FormData();
			formData.append("file", file); // Assuming backend expects the field to be named "file"

			const response = await axiosInstance.post("/user/upload", formData, {
				headers: {
					"Content-Type": "multipart/form-data",
				},
			});

			// console.log(response.data);
			return response.data; // Assuming the response returns updated user profile picture URL
		} catch (error: any) {
			// console.log(error);
			return thunkAPI.rejectWithValue(error.response.data.message);
		}
	}
);

export const sendVerifyEmail = createAsyncThunk(
	"user/send-verify-email",
	async (_, thunkAPI) => {
		try {
			const response = await axiosInstance.post("/user/send-verify-email");
			// console.log(response.data);
			return response.data; // Assuming the response returns updated user details
		} catch (error: any) {
			// console.log(error);
			return thunkAPI.rejectWithValue(error.response.data.message);
		}
	}
);

export const updateUserDetails = createAsyncThunk(
	"user/updateUserDetails",
	async (
		userData: {
			firstName: string;
			lastName: string;
			email: string;
		},
		thunkAPI
	) => {
		try {
			const response = await axiosInstance.post(
				"/user/update-details",
				userData
			);
			// console.log(response.data);
			return response.data; // Assuming the response returns updated user details
		} catch (error: any) {
			// console.log(error);
			return thunkAPI.rejectWithValue(error.response.data.message);
		}
	}
);

export const getUser = createAsyncThunk("user/getUser", async (_, thunkAPI) => {
	try {
		// Retrieve token from AsyncStorage
		const token = await AsyncStorage.getItem("token");

		// Fetch user details from the server
		const response = await axiosInstance.get("user/get-details");

		// Include token in the returned data
		return { ...response.data, token };
	} catch (error: any) {
		return thunkAPI.rejectWithValue(error.response?.data?.message);
	}
});

export const registerUser = createAsyncThunk(
	"user/registerUser",
	async (
		userData: {
			firstName: string;
			lastName: string;
			email: string;
			password: string;
		},
		thunkAPI
	) => {
		try {
			const response = await axiosInstance.post("/auth/register", userData);
			// console.log(response.data);
			return response.data; // Assuming the response returns user details including token
		} catch (error: any) {
			// console.log(error);
			return thunkAPI.rejectWithValue(error.response.data.message);
		}
	}
);

export const loginUser = createAsyncThunk(
	"user/loginUser",
	async (data: { email: string; password: string }, thunkAPI) => {
		try {
			const response = await axiosInstance.post("/auth/login", data);
			console.log(response.data);
			return response.data; // Assuming the response returns user details including token
		} catch (error: any) {
			// console.log(error);
			return thunkAPI.rejectWithValue(error.response.data.message);
		}
	}
);

const userSlice = createSlice({
	name: "user",
	initialState,
	reducers: {
		updateUser: (state, action) => {
			state.firstName = action.payload.firstName;
			state.lastName = action.payload.lastName;
			state.token = action.payload.token;
			state.email = action.payload.email;
		},
		logout: (state) => {
			AsyncStorage.removeItem("token");
			Object.assign(state, initialState);
		},
	},
	extraReducers: (builder) => {
		builder
			.addCase(getUser.pending, (state) => {
				state.status = "loading";
			})
			.addCase(getUser.fulfilled, (state, action) => {
				state.status = "succeeded";
				state.token = action.payload.token;
				state.email = action.payload.email;
				state.firstName = action.payload.firstName;
				state.emailVerified = action.payload.emailVerified;
				state.lastName = action.payload.lastName;
				state.displayPicture = action.payload.displayPicture;
				state.isUserDetailsFetched = true;
			})
			.addCase(getUser.rejected, (state, action) => {
				state.status = "failed";
			});

		builder
			.addCase(registerUser.pending, (state) => {
				state.status = "loading";
			})
			.addCase(registerUser.fulfilled, (state, action) => {
				state.status = "succeeded";
				state.token = action.payload.token;

				// configureAxios(action.payload.token);
				AsyncStorage.setItem("token", action.payload.token);
			})
			.addCase(registerUser.rejected, (state, action) => {
				state.status = "failed";
			});

		builder
			.addCase(loginUser.pending, (state) => {
				state.status = "loading";
			})
			.addCase(loginUser.fulfilled, (state, action) => {
				state.status = "succeeded";
				state.token = action.payload.token;
				AsyncStorage.setItem("token", action.payload.token);
				// configureAxios(action.payload.token);
			})
			.addCase(loginUser.rejected, (state, action) => {
				state.status = "failed";
			});

		builder
			.addCase(sendVerifyEmail.pending, (state) => {
				state.status = "loading";
			})
			.addCase(sendVerifyEmail.fulfilled, (state, action) => {
				state.status = "succeeded";
			})
			.addCase(sendVerifyEmail.rejected, (state, action) => {
				state.status = "failed";
			});

		builder
			.addCase(updateUserDetails.pending, (state) => {
				state.status = "loading";
			})
			.addCase(updateUserDetails.fulfilled, (state, action) => {
				state.status = "succeeded";
				state.firstName = action.payload.firstName;
				state.lastName = action.payload.lastName;
				state.email = action.payload.email;
				// console.log("User details updated successfully");
			})
			.addCase(updateUserDetails.rejected, (state, action) => {
				state.status = "failed";
				// console.log("Failed to update user details");
			});

		builder
			.addCase(uploadProfilePicture.pending, (state) => {
				state.status = "loading";
			})
			.addCase(uploadProfilePicture.fulfilled, (state, action) => {
				state.status = "succeeded";
				state.displayPicture = action.payload.imageUrl;
				// console.log("Display picture updated");
			})
			.addCase(uploadProfilePicture.rejected, (state, action) => {
				state.status = "failed";
				// console.log("Failed to update display picture");
			});
	},
});

export const { updateUser, logout } = userSlice.actions;

export default userSlice.reducer;
