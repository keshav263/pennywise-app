import {
	View,
	Text,
	Image,
	ImageBackground,
	FlatList,
	ActivityIndicator,
	TouchableOpacity,
	Dimensions,
	Alert,
	BackHandler,
} from "react-native";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/app/store";
import { useTheme } from "@/ThemeContext";
import { SafeAreaView } from "react-native-safe-area-context";
import { AntDesign, FontAwesome, Ionicons } from "@expo/vector-icons";
import HomeCoverButton from "@/components/HomeCoverButton";
import { Href, router, useFocusEffect } from "expo-router";
import { formatBalance, getLighterColor } from "../services/utils";
import { getAllExpense } from "../reducers/useExpenseSlice";
import { getAllIncome } from "../reducers/useIncomeSlice";
import {
	getAllAccounts,
	getAllAccountTransfers,
} from "../reducers/useAccountSlice";
import { getAllCategory } from "../reducers/useCategorySlice";
import { getAllBudgets } from "../reducers/useBudgetSlice";
import { getUser, sendVerifyEmail } from "../reducers/useAuthSlice";
import { Video, ResizeMode } from "expo-av";
import SendVerifyEmail from "@/components/screens/SendVerifyEmail";
import { initializeCurrency } from "../reducers/useSettingsSlice";

const { width: screenWidth } = Dimensions.get("window");

const isTablet = screenWidth > 768;

export default function Home() {
	const { theme } = useTheme();

	// Extracting the name from the Redux store
	const {
		firstName,
		lastName,
		displayPicture,
		status: ues,
		isUserDetailsFetched,
		token,
		emailVerified,
	} = useSelector((state: RootState) => state.auth);
	const { balance } = useSelector((state: RootState) => state.user);
	const {
		expenses,
		status: es,
		isExpensesFetched,
	} = useSelector((state: RootState) => state.expense);
	const { status: is, isIncomesFetched } = useSelector(
		(state: RootState) => state.income
	);

	const {
		status: aes,
		isAccountsFetched,
		isAccountTransfersFetched,
		accountTransfers,
		accounts,
	} = useSelector((state: RootState) => state.account);
	const { status: cs, isCategoriesFetched } = useSelector(
		(state: RootState) => state.category
	);

	const { isInitialized } = useSelector((state: RootState) => state.settings);

	const { status: bs, isBudgetsFetched } = useSelector(
		(state: RootState) => state.budget
	);

	const [showBalance, setShowBalance] = useState<boolean>(false);

	const dispatch = useDispatch<AppDispatch>();

	const ItemSeparator = () => (
		<View
			style={{
				width: 20,
				backgroundColor: theme.colors.lightGrey,
			}}
		/>
	);

	useEffect(() => {
		if (!isInitialized) {
			console.log("Initialized currency");
			dispatch(initializeCurrency());
		}
	}, []);

	useFocusEffect(
		useCallback(() => {
			// Handle back button press to prompt exit confirmation

			const backAction = () => {
				Alert.alert(
					"Exit App",
					"Are you sure you want to exit the app?",
					[
						{
							text: "No",
							style: "cancel",
						},
						{
							text: "Yes",
							onPress: () => BackHandler.exitApp(),
						},
					],
					{ cancelable: true }
				);
				return true; // Prevent default back action
			};

			BackHandler.addEventListener("hardwareBackPress", backAction);

			return () =>
				BackHandler.removeEventListener("hardwareBackPress", backAction);
		}, [])
	);

	useEffect(() => {
		if (!token) {
			console.log("No token");
			return;
		}

		// cant add ues === "idle" because authReducer is already not idle when loggin in
		if (!isUserDetailsFetched) {
			console.log("Fetched user details");
			dispatch(getUser());
		}

		if (!isCategoriesFetched && cs === "idle") {
			console.log("Categories fetched");
			dispatch(getAllCategory());
		}

		if (!isExpensesFetched && es === "idle") {
			console.log("Expenses fetched");
			dispatch(getAllExpense());
		}

		if (!isIncomesFetched && is === "idle") {
			console.log("Income fetched");
			dispatch(getAllIncome());
		}

		if (!isAccountsFetched && aes === "idle") {
			console.log("Accounts fetched");
			dispatch(getAllAccounts());
		}

		if (!isAccountTransfersFetched && aes === "idle") {
			console.log("Account transfers fetched");
			dispatch(getAllAccountTransfers());
		}

		if (!isBudgetsFetched && bs === "idle") {
			console.log("Budgets fetched");
			dispatch(getAllBudgets());
		}
	}, [
		token,
		dispatch,
		isExpensesFetched,
		isIncomesFetched,
		isAccountsFetched,
		isCategoriesFetched,
		isBudgetsFetched,
	]);

	if (
		es === "loading" ||
		is === "loading" ||
		aes === "loading" ||
		cs === "loading" ||
		bs === "loading" ||
		ues === "loading"
	) {
		return (
			<SafeAreaView
				style={{
					flex: 1,
					justifyContent: "center",
					alignItems: "center",
					backgroundColor: "#6A6FA8",
				}}
			>
				{/* <ActivityIndicator size="large" color={theme.colors.primary} /> */}
				<Video
					source={require("../../assets/videos/loading.mp4")} // Path to your video
					style={{
						width: 200,
						height: 200,
					}}
					shouldPlay={true}
					resizeMode={ResizeMode.CONTAIN}
					isLooping
					isMuted
				/>
			</SafeAreaView>
		);
	}

	if (!emailVerified) {
		return <SendVerifyEmail />;
	}

	return (
		<View style={{ flex: 1, backgroundColor: theme.colors.background }}>
			<ImageBackground
				source={require("@/assets/images/home-cover.jpg")}
				style={{ width: "100%" }}
				resizeMode="cover"
			>
				<View
					style={{
						paddingHorizontal: 16,
						paddingTop: 64,
						paddingBottom: 64,
					}}
				>
					<View
						style={{
							flexDirection: "row",
							justifyContent: "space-between",
							alignItems: "center",
						}}
					>
						<View
							style={{ flexDirection: "row", gap: 12, alignItems: "center" }}
						>
							<Image
								style={{ height: 50, width: 50, borderRadius: 16 }}
								source={{
									uri:
										displayPicture ||
										"https://www.gravatar.com/avatar/?d=identicon",
								}}
							/>
							<View style={{ gap: 2 }}>
								<Text style={[theme.fonts.subtitle, { color: "#fff" }]}>
									{firstName}
								</Text>
								<Text style={[theme.fonts.body, { color: "#fff" }]}>
									{lastName}
								</Text>
							</View>
						</View>
						{/* <View
							style={{
								height: 50,
								width: 50,
								borderRadius: 16,
								alignItems: "center",
								justifyContent: "center",
								backgroundColor: "rgba(255, 255, 255,0.1)",
								borderWidth: 0.4,
								borderColor: "rgba(255, 255, 255,0.5)",
							}}
						>
							<Ionicons name="notifications" size={24} color="white" />
						</View> */}
					</View>

					<View
						style={{
							marginTop: "20%",
						}}
					>
						<View style={{}}>
							<Text
								style={[
									theme.fonts.subtitle,
									{ color: "rgba(243, 245, 247,0.8)" },
								]}
							>
								Balance
							</Text>
							<View style={{ flexDirection: "row", alignItems: "center" }}>
								{showBalance ? (
									<Text style={[theme.fonts.bigTitleMedium, { color: "#fff" }]}>
										{formatBalance(
											accounts.reduce(
												(acc, curr) => acc + Number(curr.balance), // Convert balance to number
												0 // Initial value is 0
											)
										)}
									</Text>
								) : (
									<View
										style={{
											height: 62,
											alignItems: "center",
											overflow: "hidden",
										}}
									>
										<Text
											style={[
												theme.fonts.bigTitleMedium,

												{
													color: "#fff",
													paddingTop: 20,
												},
											]}
										>
											*******
										</Text>
									</View>
								)}

								<TouchableOpacity
									onPress={() => setShowBalance(!showBalance)}
									style={{ marginLeft: 10 }}
								>
									<Ionicons
										name={showBalance ? "eye" : "eye-off"}
										size={20}
										color="#fff"
									/>
								</TouchableOpacity>
							</View>
						</View>
					</View>
					<View
						style={{
							marginTop: 40,
							flexDirection: "row",
							justifyContent: isTablet ? "flex-start" : "space-between",
							gap: isTablet ? 16 : 0,
						}}
					>
						<HomeCoverButton
							title="Expenses"
							onPress={() => {
								router.push("/expenses" as Href);
							}}
						/>
						<HomeCoverButton
							title="Incomes"
							onPress={() => {
								router.push("/incomes" as Href);
							}}
						/>
						<HomeCoverButton
							title="Budgets"
							onPress={() => {
								router.push("/budgets" as Href);
							}}
						/>
						<HomeCoverButton
							title="More"
							onPress={() => {
								router.push("/(tabs)/user" as Href);
							}}
						/>
					</View>
				</View>
			</ImageBackground>
			<View
				style={{
					backgroundColor: theme.colors.background,
					marginTop: -30,
					paddingHorizontal: 16,
					paddingVertical: 36,
					width: "100%",
					borderTopLeftRadius: 30,
					borderTopRightRadius: 30,
					gap: 18,
				}}
			>
				<View
					style={{
						flexDirection: "row",
						alignItems: "center",
						justifyContent: "space-between",
					}}
				>
					<Text
						style={[theme.fonts.smallTitleMedium, { color: theme.colors.dark }]}
					>
						Expenses
					</Text>
					<Text
						onPress={() => {
							router.push("/expenses");
						}}
						style={[
							theme.fonts.subtitleMedium,
							{ color: theme.colors.primary },
						]}
					>
						See all
					</Text>
				</View>
				<FlatList
					data={expenses}
					horizontal
					ItemSeparatorComponent={ItemSeparator}
					showsHorizontalScrollIndicator={false}
					ListEmptyComponent={
						<View
							style={{
								width: screenWidth - 32,
								height: 100,
								alignItems: "center",
								justifyContent: "center",
							}}
						>
							<Text style={[theme.fonts.body]}>No expenses yet</Text>
						</View>
					}
					renderItem={({ item }) => {
						return (
							<TouchableOpacity
								onPress={() => {
									router.push({
										pathname: "/(tabs)/txn",
										params: {
											transactionId: item.id,
											transactionType: item.type,
										},
									});
								}}
								style={{
									padding: 16,
									paddingRight: 44,
									flexDirection: "column",
									gap: 12,
									borderWidth: 1,
									borderColor: theme.colors.lightGreyTint,
									borderRadius: 24,
								}}
							>
								<View
									style={{
										backgroundColor: getLighterColor(item.category.color, 60),
										width: 80,
										height: 80,
										borderRadius: 20,
										alignItems: "center",
										justifyContent: "center",
									}}
								>
									<AntDesign
										name={item.category.icon}
										color={item.category.color}
										size={35}
									/>
								</View>
								<Text
									style={[theme.fonts.body, { color: theme.colors.greyTint }]}
								>
									{item.category.name}
								</Text>
								<Text
									style={[theme.fonts.h4Medium, { color: theme.colors.dark }]}
								>
									{formatBalance(Number(item.amount))}
								</Text>
							</TouchableOpacity>
						);
					}}
				/>
			</View>
		</View>
	);
}
