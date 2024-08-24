import { View, Text } from "react-native";
import React from "react";
import { BottomSheetModal, BottomSheetView } from "@gorhom/bottom-sheet";
import { AntDesign } from "@expo/vector-icons";
import { TextInput } from "react-native-paper";
import { useTheme } from "@/ThemeContext";
import Button from "../Themed/Button";

interface PaymentModeBottomSheetProps {
	paymentModeRef: React.RefObject<BottomSheetModal>;
	onSavePaymentMode: (paymentMode: string) => void;
}

export default function PaymentMode({
	paymentModeRef,
	onSavePaymentMode,
}: PaymentModeBottomSheetProps) {
	const { theme } = useTheme();
	const [paymentMode, setPaymentMode] = React.useState("");

	return (
		<BottomSheetModal
			snapPoints={["30%"]}
			ref={paymentModeRef}
			index={0}
			enableOverDrag={true} // Enable dragging over the parent modal
			backdropComponent={null} // No backdrop for child modal
		>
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
						<AntDesign name="close" size={20} color="black" />
					</View>

					<TextInput
						mode="outlined"
						placeholder="Payment mode name"
						value={paymentMode}
						onChangeText={setPaymentMode}
					/>
					<Button
						text="Save"
						onPress={() => {
							onSavePaymentMode(paymentMode);
							paymentModeRef.current?.dismiss();
						}}
					/>
				</View>
			</BottomSheetView>
		</BottomSheetModal>
	);
}
