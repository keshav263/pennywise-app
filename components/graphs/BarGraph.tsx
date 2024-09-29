import { CategoryData } from "@/app/reducers/useCategorySlice";
import { TransactionData } from "@/app/reducers/useExpenseSlice";
import { useTheme } from "@/ThemeContext";
import React from "react";
import { Dimensions, Text, View } from "react-native";
import { PieChart } from "react-native-chart-kit";

const screenWidth = Dimensions.get("window").width;

interface PieGraphProps {
	expenses: TransactionData[];
	categories: CategoryData[];
}

const PieGraph = ({ expenses, categories }: PieGraphProps) => {
	const { theme } = useTheme();
	const processData = () => {
		const categoryMap: Record<
			string,
			{
				name: String;
				amount: number;
				color: String;
				legendFontColor: string;
				legendFontSize: number;
			}
		> = {};

		// Initialize category map with 0 values for all categories
		categories.forEach((category) => {
			categoryMap[category.id] = {
				name: category.name,
				amount: 0,
				color: category.color,
				legendFontColor: category.color,
				legendFontSize: 15,
			};
		});

		// Add expenses to their respective categories
		expenses.forEach((expense) => {
			if (categoryMap[expense.category.id]) {
				categoryMap[expense.category.id].amount += parseFloat(expense.amount);
			}
		});

		// Prepare data for the PieChart
		return Object.values(categoryMap)
			.filter((category) => category.amount > 0) // Filter out categories with no expenses
			.map((category) => ({
				name: category.name,
				population: category.amount,
				color: category.color,
				// legendFontColor: "#7F7F7F",
				// legendFontSize: 15,
			}));
	};

	const data = processData();

	return (
		<View style={{ justifyContent: "center", alignItems: "center" }}>
			{data.length > 0 ? (
				<View
					style={{
						width: "90%",
						height: 320,
						justifyContent: "center",
						alignItems: "center",
						backgroundColor: theme.colors.lightGreyTint,
						borderRadius: 18,
						marginVertical: 20,
						padding: 20,
					}}
				>
					<Text style={{ textAlign: "left", alignSelf: "flex-start" }}>
						Category-wise expenses
					</Text>
					<PieChart
						data={data}
						width={240} // Adjust width as needed
						height={260}
						chartConfig={{
							backgroundColor: "#fff",
							backgroundGradientFrom: "#f5f5f5",
							backgroundGradientTo: "#f5f5f5",
							color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
							labelColor: () => `rgba(128, 128, 128, 1)`,
							decimalPlaces: 2,
							style: {
								borderRadius: 16,
							},
						}}
						paddingLeft="60"
						accessor={"population"}
						backgroundColor={"transparent"}
						absolute // For absolute values
						style={{
							marginVertical: 8,
							borderRadius: 16,
						}}
						hasLegend={false} // Hide legend
					/>
				</View>
			) : (
				<Text>No data available for the selected period.</Text>
			)}
		</View>
	);
};

export default PieGraph;
