import React, { useEffect, useRef, useState } from "react";
import {
	View,
	Text,
	Dimensions,
	Image,
	TouchableOpacity,
	Alert,
	ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "@/ThemeContext";
import * as DocumentPicker from "expo-document-picker";
import Header from "@/components/Header";
import Button from "@/components/Themed/Button";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../store";
import { BottomSheetModalRef } from "@gorhom/bottom-sheet/lib/typescript/components/bottomSheetModalProvider/types";
import Account from "@/components/bottom-sheet/account";
import { BottomSheetModal } from "@gorhom/bottom-sheet";
import AccountToggle from "@/components/bottom-sheet/accountToggle";
import * as FileSystem from "expo-file-system";
import { createBulkTransaction } from "../reducers/useBulkTransactionSlice";
import { ActivityIndicator } from "react-native-paper";
import { router } from "expo-router";

const { width: screenWidth, height: screenHeight } = Dimensions.get("window");

export default function Index() {
	const { theme } = useTheme();

	const { status } = useSelector((state: RootState) => state.bulkTransaction);

	const horizontalPadding = 16;
	const listWidth = screenWidth - horizontalPadding * 2;

	const [loadingText, setLoadingText] = useState<string>(""); // Tracks the current loading text

	// Sequence of loading texts
	const loadingMessages = [
		"Extracting data from PDF...",
		"Creating categories...",
		"Creating incomes...",
		"Creating expenses...",
		"Updating account balance...",
	];

	const dispatch = useDispatch<AppDispatch>();

	const ref = useRef<BottomSheetModal>(null);
	const accountRef = useRef<BottomSheetModal>(null);

	const { accounts } = useSelector((state: RootState) => state.account);

	console.log({ accounts });

	const [selectedFile, setSelectedFile] =
		useState<DocumentPicker.DocumentPickerAsset | null>(null);

	const handleDocumentPick = async () => {
		if (accounts.length <= 1) {
			// Alert with two options: No Thanks and Create Now
			return Alert.alert(
				"Need an account",
				"You don't own an account yet. Please create one to continue",
				[
					{
						text: "No Thanks",
						style: "cancel",
					},
					{
						text: "Create Now",
						style: "default",
						onPress: () => ref.current?.present(), // Open the bottom sheet
					},
				]
			);
		}

		try {
			const result = await DocumentPicker.getDocumentAsync({
				type: [
					"application/pdf",
					"application/vnd.ms-excel",
					"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
				], // Accept PDF and Excel files only
				copyToCacheDirectory: true, // Copy file to cache directory
			});

			if (!result.canceled) {
				// Store the selected file
				setSelectedFile(result.assets[0]);

				const fileExtension = result.assets[0].uri
					.split(".")
					.pop()
					?.toLowerCase();
				if (
					fileExtension === "pdf" ||
					fileExtension === "xls" ||
					fileExtension === "xlsx"
				) {
					accountRef.current?.present();
				} else {
					alert("Please select a PDF or Excel file.");
				}
			}
		} catch (error) {
			console.error("Error picking document:", error);
		}
	};

	const handleSave = async (accountId: number) => {
		if (!selectedFile) {
			alert("No file selected!");
			return;
		}

		try {
			const file = {
				uri: selectedFile.uri,
				name: selectedFile.name,
				type: selectedFile.mimeType,
			} as unknown as File;

			// Dispatch the action with FormData
			const action = await dispatch(createBulkTransaction({ file, accountId }));
			console.log("Action result:", action);
			Alert.alert(
				"Transactions added",
				"You can check all your expenses and incomes from home tab"
			);
			router.replace("/(tabs)/home");
		} catch (error) {
			console.error("Error processing file:", error);
		}
	};

	useEffect(() => {
		const handleStartLoading = () => {
			setLoadingText(""); // Clear any previous text

			// Sequentially update loading text every few seconds
			let step = 0;
			const intervalId = setInterval(() => {
				if (step < loadingMessages.length) {
					setLoadingText(loadingMessages[step]);
					step += 1;
				} else {
					clearInterval(intervalId); // Stop updating when all steps are done
				}
			}, 3500); // Change text every 2 seconds (you can adjust this time)
		};

		if (status === "loading") {
			handleStartLoading();
		}
	}, [status]);

	const renderLoadingView = () => {
		return (
			<SafeAreaView
				style={{
					paddingHorizontal: horizontalPadding,
					flex: 1,
					alignItems: "center",
					justifyContent: "center",
					gap: 16,
				}}
			>
				<ActivityIndicator size="large" color={theme.colors.primary} />
				<Text style={[theme.fonts.h5Regular]}>{loadingText}</Text>
			</SafeAreaView>
		);
	};

	if (status === "loading") {
		return renderLoadingView();
	}

	return (
		<SafeAreaView style={{ paddingHorizontal: horizontalPadding, flex: 1 }}>
			<ScrollView>
				<Header route={"/(tabs)/user"} text={"Add bulk transactions"} />
				<View style={{ gap: 8 }}>
					<Image
						style={{
							width: screenWidth - horizontalPadding,
							height: screenHeight / 3,
						}}
						resizeMode="contain"
						source={require("@/assets/images/upload-illustration.png")}
					/>
					<Text style={[theme.fonts.h4Medium, { textAlign: "center" }]}>
						Upload statement
					</Text>
					<Text
						style={[
							theme.fonts.body,
							{
								textAlign: "center",
								color: theme.colors.greyTint,
							},
						]}
					>
						.xls, .xlsx and .pdf supported
					</Text>

					<Text
						style={[
							theme.fonts.captionRegular,
							{
								textAlign: "center",
								color: theme.colors.darkTint,
								marginTop: 8,
							},
						]}
					>
						Use this feature to upload a document and pennywise will
						automatically sort all your transactions into incomes and expenses
					</Text>
					{/* Centered Upload Button */}
					<Button
						loading={false}
						text="Upload"
						onPress={handleDocumentPick}
						style={{
							marginTop: 20,
						}}
					></Button>
					<Text
						style={[
							theme.fonts.tinyRegular,
							{ color: theme.colors.greyTint, marginTop: 30 },
						]}
					>
						Note: Your bank statements are not stored by us or the third party.
						They are securely processed to extract transactions without
						retention
					</Text>
				</View>
				<Account bottomSheetModalRef={ref} />
				<AccountToggle accountRef={accountRef} onPress={handleSave} />
			</ScrollView>
		</SafeAreaView>
	);
}
