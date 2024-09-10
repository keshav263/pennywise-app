import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./reducers/useAuthSlice";
import categoryReducer from "./reducers/useCategorySlice";
import accountReducer from "./reducers/useAccountSlice";
import expenseReducer from "./reducers/useExpenseSlice";
import incomeReducer from "./reducers/useIncomeSlice";
import userReducer from "./reducers/useUserSlice";

export const store = configureStore({
	reducer: {
		auth: authReducer,
		category: categoryReducer,
		account: accountReducer,
		expense: expenseReducer,
		income: incomeReducer,
		user: userReducer,
	},
});

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch;
