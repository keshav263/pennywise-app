import { useEffect, useMemo, useRef } from "react";
import { useSelector } from "react-redux";
import { RootState } from "@/app/store";
import { BudgetData } from "@/app/reducers/useBudgetSlice";

export function useMonthlyBudget(budget: BudgetData) {
	const { groupedExpeneses } = useSelector((state: RootState) => state.expense);
	const cachedMonthlyExpenses = useRef<
		Map<string, { totalSpent: number; percentageUsed: number }>
	>(new Map());

	useEffect(() => {
		// Clear cache whenever groupedExpeneses changes
		cachedMonthlyExpenses.current.clear();
	}, [groupedExpeneses]);

	const { totalSpent, percentageUsed } = useMemo(() => {
		if (!budget) return { totalSpent: 0, percentageUsed: 0 };

		const budgetMonth = budget.month;

		// Use cached result if available
		if (cachedMonthlyExpenses.current.has(budgetMonth)) {
			return cachedMonthlyExpenses.current.get(budgetMonth)!;
		}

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

		// Cache the calculated result
		cachedMonthlyExpenses.current.set(budgetMonth, {
			totalSpent,
			percentageUsed,
		});

		return { totalSpent, percentageUsed };
	}, [groupedExpeneses, budget]);

	return { totalSpent, percentageUsed };
}
