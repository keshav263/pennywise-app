import React, { useState, useEffect } from "react";
import { BottomSheetModal, BottomSheetView } from "@gorhom/bottom-sheet";
import { View, Text } from "react-native";
import { AntDesign } from "@expo/vector-icons";
import { useTheme } from "@/ThemeContext";
import { TextInput } from "react-native-paper";
import Button from "../Themed/Button";

interface PaymentModeBottomSheetProps {
	bottomSheetModalRef: React.RefObject<BottomSheetModal>;
	onSave: (paymentMode: string) => void;
	initialPaymentMode?: string;
}

export default function PaymentModeBottomSheet({
	bottomSheetModalRef,
	onSave,
	initialPaymentMode = "",
}: PaymentModeBottomSheetProps) {
	const [paymentMode, setPaymentMode] = useState(initialPaymentMode);
	const { theme } = useTheme();

	// Update state when initialPaymentMode prop changes
	useEffect(() => {
		setPaymentMode(initialPaymentMode);
	}, [initialPaymentMode]);

	return (
		<BottomSheetModal ref={bottomSheetModalRef} index={0} snapPoints={["30%"]}>
			<BottomSheetView style={{ padding: 16 }}>
				<View style={{ gap: 16 }}>
					<View
						style={{
							flexDirection: "row",
							alignItems: "center",
							justifyContent: "space-between",
						}}
					>
						<Text style={[theme.fonts.subtitle]}>Add Payment Mode</Text>
						<AntDesign
							onPress={() => {
								bottomSheetModalRef.current?.dismiss();
							}}
							name="close"
							size={20}
							color="black"
						/>
					</View>
					<TextInput
						mode="outlined"
						placeholder="Payment mode name"
						value={paymentMode}
						onChangeText={setPaymentMode}
					/>
					<Button
						loading={false}
						text="Save"
						onPress={() => {
							onSave(paymentMode);
							bottomSheetModalRef.current?.dismiss();
						}}
					/>
				</View>
			</BottomSheetView>
		</BottomSheetModal>
	);
}
