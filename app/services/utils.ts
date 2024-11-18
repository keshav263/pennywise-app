// utils/transactionUtils.ts
import { TransactionData } from "@/app/reducers/useExpenseSlice";
import dayjs from "dayjs";
import isSameOrBefore from "dayjs/plugin/isSameOrBefore";
import isSameOrAfter from "dayjs/plugin/isSameOrAfter";
import { BudgetData } from "../reducers/useBudgetSlice";
import { store } from "../store";

// Extend dayjs with necessary plugins
dayjs.extend(isSameOrBefore);
dayjs.extend(isSameOrAfter);

export const getLighterColor = (hex: string, percent: number) => {
	const num = parseInt(hex.replace("#", ""), 16);
	const amt = Math.round(2.55 * percent);
	const R = (num >> 16) + amt;
	const G = ((num >> 8) & 0x00ff) + amt;
	const B = (num & 0x0000ff) + amt;
	return `#${(
		0x1000000 +
		(R < 255 ? (R < 1 ? 0 : R) : 255) * 0x10000 +
		(G < 255 ? (G < 1 ? 0 : G) : 255) * 0x100 +
		(B < 255 ? (B < 1 ? 0 : B) : 255)
	)
		.toString(16)
		.slice(1)
		.toUpperCase()}`;
};

export const formatBalance = (balance: number) => {
	const state = store.getState();
	const currency = state.settings.currency;

	return new Intl.NumberFormat("en-IN", {
		style: "currency",
		currency,
		maximumFractionDigits: 0,
	}).format(balance);
};

// Utility function to format the date as "Month, Year"
export const formatDateToMonthYear = (yearMonth: string) => {
	const [year, month] = yearMonth.split("-");

	// Create a new date using the year and month (add a day to avoid month issues)
	const date = new Date(parseInt(year), parseInt(month) - 1, 1);

	// Use Intl.DateTimeFormat to format the date to "Month, Year"
	return new Intl.DateTimeFormat("en-US", {
		year: "numeric",
		month: "long",
	}).format(date);
};

export function getTransactionsForPeriod(
	incomes: TransactionData[],
	expenses: TransactionData[],
	period: string,
	currentDate: dayjs.Dayjs // Accept currentDate as a parameter
) {
	let filteredIncomes: TransactionData[] = [];
	let filteredExpenses: TransactionData[] = [];

	switch (period) {
		case "Day":
			filteredIncomes = incomes.filter((income) =>
				dayjs(income.date).isSame(currentDate, "day")
			);
			filteredExpenses = expenses.filter((expense) =>
				dayjs(expense.date).isSame(currentDate, "day")
			);
			break;
		case "Week": {
			const startOfWeek = currentDate.startOf("week");
			const endOfWeek = currentDate.endOf("week");

			filteredIncomes = incomes.filter(
				(income) =>
					dayjs(income.date).isSameOrAfter(startOfWeek) &&
					dayjs(income.date).isSameOrBefore(endOfWeek)
			);
			filteredExpenses = expenses.filter(
				(expense) =>
					dayjs(expense.date).isSameOrAfter(startOfWeek) &&
					dayjs(expense.date).isSameOrBefore(endOfWeek)
			);
			break;
		}
		case "Month":
			filteredIncomes = incomes.filter((income) =>
				dayjs(income.date).isSame(currentDate, "month")
			);
			filteredExpenses = expenses.filter((expense) =>
				dayjs(expense.date).isSame(currentDate, "month")
			);
			break;
		case "Year":
			filteredIncomes = incomes.filter((income) =>
				dayjs(income.date).isSame(currentDate, "year")
			);
			filteredExpenses = expenses.filter((expense) =>
				dayjs(expense.date).isSame(currentDate, "year")
			);
			break;
		default:
			filteredIncomes = incomes;
			filteredExpenses = expenses;
			break;
	}

	// Calculate total income, expenses, and balance
	const totalIncome = filteredIncomes.reduce(
		(sum, income) => sum + parseInt(income.amount),
		0
	);
	const totalExpenses = filteredExpenses.reduce(
		(sum, expense) => sum + parseInt(expense.amount),
		0
	);
	const balance = totalIncome - totalExpenses;

	return {
		totalIncome,
		totalExpenses,
		balance,
		filteredIncomes,
		filteredExpenses,
	};
}
