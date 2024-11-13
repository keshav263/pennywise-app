import {
	View,
	Text,
	TouchableOpacity,
	StyleSheet,
	ScrollView,
	Alert,
	Dimensions,
} from "react-native";
import React, { useState, useEffect } from "react";
import { router, useLocalSearchParams } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "@/ThemeContext";
import { AntDesign, FontAwesome } from "@expo/vector-icons";
import { Divider, TextInput } from "react-native-paper";
import Button from "@/components/Themed/Button";
import {
	CategoryData,
	createCategory,
	editCategory,
} from "@/app/reducers/useCategorySlice";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/app/store";
import { getLighterColor } from "@/app/services/utils";
import Header from "@/components/Header";
import Toast from "react-native-root-toast";

const { width } = Dimensions.get("window");

console.log({ width });

// Define colors and icons
const colors = [
	"#FF5733",
	"#FFBD33",
	"#DBFF33",
	"#75FF33",
	"#33FF57",
	"#33FFAB",
	"#33DBFF",
	"#339BFF",
	"#334DFF",
	"#6A33FF",
	"#B833FF",
	"#FF33A6",
	"#FF3355",
	"#FF6F33",
	"#FF9F33",
	"#FFBF33",
	"#FFFF33",
	"#BFFF33",
	"#80FF33",
	"#33FF6A",
	"#33FF9B",
	"#33DBB8",
	"#33A6FF",
	"#3366FF",
	"#5C33FF",
	"#7C33FF",
	"#A533FF",
	"#C633FF",
	"#FF33C4",

	"#FF6C6C",
	"#FF8A33",
	"#FFA233",

	"#C4FF33",
	"#8BFF33",
	"#33FF66",
	"#33FF99",
	"#33B8FF",
];

const icons = [
	"shoppingcart", // Groceries, shopping
	"home", // Rent or home-related expenses
	"car", // Transport
	"wallet", // General expenses, wallet
	"creditcard", // Card payments
	"tagso", // Discounts or deals
	"gift", // Gifts or donations
	"calendar", // Calendar for scheduled expenses
	"phone", // Mobile or phone expenses
	"tool", // Maintenance or repairs
	"camerao", // Photography or media expenses
	"rest", // Restaurant or dining
	"hearto", // Health or wellness
	"medicinebox", // Medical or health-related
	"pushpino", // Office or stationery
	"rocket1", // Travel or transportation,
	"smileo", // Salary or rewards
	"like2", // Interests or passive income
	"bank", // Bank or financial sources
	"customerservice",
	"picture",
	"wifi",
];

export default function Index() {
	const { categoryId } = useLocalSearchParams();
	const { theme } = useTheme();
	const { categories, status } = useSelector(
		(state: RootState) => state.category
	);
	const dispatch = useDispatch<AppDispatch>();
	const [data, setData] = useState<CategoryData>({
		type: "EXPENSE",
		id: "",
		name: "",
		description: "",
		icon: "",
		color: "",
	});

	useEffect(() => {
		if (categoryId) {
			if (categories.length === 0 || categoryId === "add") {
				// console.log("Categories are not yet loaded.");
				return;
			}

			const category = categories.find(
				(c: CategoryData) => c.id.toString() === categoryId
			);
			setData({
				type: category?.type || "",
				id: category?.id || "",
				name: category?.name || "",
				description: category?.description || "",
				icon: category?.icon || "",
				color: category?.color || "",
			});
		}
	}, [categoryId, categories]);

	const handleColorSelection = (color: string) => {
		setData((prevData) => ({ ...prevData, color }));
	};

	const handleIconSelection = (icon: string) => {
		setData((prevData) => ({ ...prevData, icon }));
	};

	const handleNameChange = (name: string) => {
		setData((prevData) => ({ ...prevData, name }));
	};

	const handleDescriptionChange = (description: string) => {
		setData((prevData) => ({ ...prevData, description }));
	};

	const showToast = (message: string) => {
		Toast.show(message, {
			duration: Toast.durations.SHORT,
			position: Toast.positions.BOTTOM,
			textColor: "white",
		});
	};

	const handleSave = async () => {
		// Basic validation
		if (!data.color) {
			showToast("Please select a color.");
			return;
		}
		if (!data.icon) {
			showToast("Please select an icon.");
			return;
		}
		if (!data.name) {
			showToast("Please enter a name.");
			return;
		}
		if (!data.type) {
			showToast("Please select a category type.");
			return;
		}

		// If all validations pass, continue with the process

		try {
			if (data.id) {
				// Editing an existing category
				const action = await dispatch(
					editCategory({
						id: data.id,
						icon: data.icon,
						name: data.name,
						color: data.color,
						description: data.description,
						type: data.type,
					})
				);
				if (editCategory.fulfilled.match(action)) {
					Alert.alert("Success", "Category edited successfully");
					router.replace("/user");
				} else if (editCategory.rejected.match(action)) {
					const errorMessage = action.payload as string;
					Alert.alert("Error", errorMessage || "Something went wrong.");
				} else {
					Alert.alert("Error", "An unexpected error occurred.");
				}
			} else {
				// console.log("Creating a new categorySports");
				// Creating a new category
				const action = await dispatch(
					createCategory({
						icon: data.icon,
						name: data.name,
						color: data.color,
						description: data.description,
						type: data.type,
					})
				);
				if (createCategory.fulfilled.match(action)) {
					Alert.alert("Success", "Category created successfully");
					router.replace("/user");
				} else if (createCategory.rejected.match(action)) {
					const errorMessage = action.payload as string;
					Alert.alert("Error", errorMessage || "Something went wrong.");
				} else {
					Alert.alert("Error", "An unexpected error occurred.");
				}
			}
		} catch (error) {
			// console.log(error);
		}
	};

	return (
		<SafeAreaView style={styles.container}>
			<ScrollView
				showsVerticalScrollIndicator={false}
				style={{ marginBottom: 60 }}
			>
				<Header
					route={null}
					text={`${categoryId === "add" ? "Add" : "Edit"} Category`}
				/>
				<View
					style={{ flexDirection: "row", alignItems: "center", marginTop: 24 }}
				>
					<View
						style={{
							backgroundColor: getLighterColor(data.color, 60),
							width: 80,
							height: 80,
							borderRadius: 40,
							alignItems: "center",
							justifyContent: "center",
						}}
					>
						<AntDesign
							name={data.icon || "home"}
							size={40}
							color={data.color || "red"}
						/>
					</View>
					<TextInput
						label="Category Name"
						value={data.name}
						onChangeText={handleNameChange}
						style={{
							fontSize: 32,
							flex: 1,
							backgroundColor: "transparent",
						}}
						underlineStyle={{
							height: 0,
						}}
					/>
				</View>
				<Divider style={{ marginVertical: 24 }} />
				<Text style={[theme.fonts.bodyMedium, styles.sectionTitle]}>
					Choose Color
				</Text>
				<View style={styles.colorContainer}>
					{colors.map((color, index) => (
						<TouchableOpacity
							key={index}
							style={{
								width: (width - 32 - 35) / 8,
								height: (width - 32 - 35) / 8,
								backgroundColor: theme.colors.background,
								borderColor:
									data.color === color ? theme.colors.primary : "transparent",
								borderWidth: data.color === color ? 2 : 0,
								transform: [{ scale: data.color === color ? 1.1 : 1 }],

								borderRadius: 100,
								alignItems: "center",
								justifyContent: "center",
								opacity: data.color === color ? 0.4 : 1,
							}}
							onPress={() => handleColorSelection(color)}
						>
							<View
								style={{
									backgroundColor: color,
									width: 20,
									height: 20,
									borderRadius: 10,
								}}
							/>
						</TouchableOpacity>
					))}
				</View>
				<Divider style={{ marginVertical: 24 }} />
				<Text style={[theme.fonts.bodyMedium, styles.sectionTitle]}>
					Choose Icon
				</Text>
				<View style={styles.iconContainer}>
					{icons.map((icon, index) => (
						<TouchableOpacity
							key={index}
							style={{
								width: (width - 32 - 56) / 5,
								height: (width - 32 - 56) / 5,
								borderRadius: 100,
								backgroundColor:
									data.icon === icon
										? theme.colors.primary
										: theme.colors.background,
								borderColor:
									data.icon === icon ? theme.colors.primary : "transparent",
								borderWidth: data.icon === icon ? 2 : 0,
								alignItems: "center",
								justifyContent: "center",
							}}
							onPress={() => handleIconSelection(icon)}
						>
							<AntDesign name={icon} size={26} color={theme.colors.dark} />
						</TouchableOpacity>
					))}
				</View>
			</ScrollView>
			<Button
				style={{
					position: "absolute",
					backgroundColor: theme.colors.primary,
					bottom: 24,
					alignSelf: "center",
					width: "100%",
				}}
				text="Continue"
				loading={status === "loading"}
				onPress={handleSave}
			></Button>
		</SafeAreaView>
	);
}

const styles = StyleSheet.create({
	container: {
		paddingHorizontal: 16,
		// backgroundColor: "red",
	},
	sectionTitle: {
		marginBottom: 16,
	},
	colorContainer: {
		flexDirection: "row",
		flexWrap: "wrap",
		paddingBottom: 16,
		gap: 5,
	},
	iconContainer: {
		flexDirection: "row",
		flexWrap: "wrap",
		// justifyContent: "space-between",
		gap: 14,
		marginBottom: 40,
	},
	colorOption: {
		backgroundColor: "#fff",
		padding: 15,
		height: 40,
		width: 40,
		borderRadius: 20,
		margin: 8,
	},
});
