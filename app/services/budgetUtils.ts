import { BudgetData } from "../reducers/useBudgetSlice";
import { GroupedTransactions } from "../reducers/useExpenseSlice";

export const getBudgetForCategoryAndMonth = (
	category: any,
	date: string,
	budgets: BudgetData[]
) => {
	// Extract the month and year from the date
	const month = new Date(date).getMonth() + 1; // getMonth() returns 0 for January, 1 for February, etc.
	const year = new Date(date).getFullYear();

	// Find the budget that matches the category and month
	const budget = budgets.find((budget) => {
		const budgetMonth = new Date(budget.month).getMonth() + 1;
		const budgetYear = new Date(budget.month).getFullYear();

		// Check if the categoryId exists in categoryLimits and matches the category.id
		return (
			budget.categoryLimits.hasOwnProperty(category.id) &&
			budgetMonth === month &&
			budgetYear === year
		);
	});

	return budget;
};

export const getTotalSpent = (
	budget: BudgetData,
	groupedExpeneses: GroupedTransactions
) => {
	const budgetMonth = budget.month;

	// Get expenses for the specific month from groupedExpeneses
	const expensesForMonth = groupedExpeneses[budgetMonth] || [];

	// Filter expenses based on the budget categories
	const categoryIds = Object.keys(budget.categoryLimits).map(Number);
	const filteredExpenses = expensesForMonth.filter((expense) =>
		categoryIds.includes(parseInt(expense.category.id))
	);

	const totalSpent = filteredExpenses.reduce(
		(acc, expense) => acc + parseFloat(expense.amount),
		0
	);
	const totalLimit = parseFloat(budget.totalLimit);
	const percentageUsed = totalLimit > 0 ? (totalSpent / totalLimit) * 100 : 0;

	return { totalSpent, percentageUsed };
};
