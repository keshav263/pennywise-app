import React, { useState } from "react";
import { View, StyleSheet, Text, Modal, Button } from "react-native";
import { Picker } from "@react-native-picker/picker";

interface MonthYearPickerProps {
	isVisible: boolean;
	onConfirm: (month: string, year: string) => void;
	onCancel: () => void;
}

const MonthYearPicker: React.FC<MonthYearPickerProps> = ({
	isVisible,
	onConfirm,
	onCancel,
}) => {
	const [tempMonth, setTempMonth] = useState("1");
	const [tempYear, setTempYear] = useState("2024");

	const months = [
		{ label: "January", value: "1" },
		{ label: "February", value: "2" },
		{ label: "March", value: "3" },
		{ label: "April", value: "4" },
		{ label: "May", value: "5" },
		{ label: "June", value: "6" },
		{ label: "July", value: "7" },
		{ label: "August", value: "8" },
		{ label: "September", value: "9" },
		{ label: "October", value: "10" },
		{ label: "November", value: "11" },
		{ label: "December", value: "12" },
	];

	const years = Array.from({ length: 20 }, (_, i) =>
		(new Date().getFullYear() - i).toString()
	);

	const handleConfirm = () => {
		onConfirm(tempMonth, tempYear);
	};

	return (
		<Modal visible={isVisible} transparent animationType="slide">
			<View style={styles.modalOverlay}>
				<View style={styles.modalContent}>
					<Text style={styles.modalTitle}>Select Month and Year</Text>

					<View style={styles.pickerContainer}>
						<Picker
							selectedValue={tempMonth}
							onValueChange={(itemValue) => setTempMonth(itemValue)}
							style={{ flex: 1 }}
						>
							{months.map((month) => (
								<Picker.Item
									key={month.value}
									label={month.label}
									value={month.value}
								/>
							))}
						</Picker>

						<Picker
							selectedValue={tempYear}
							onValueChange={(itemValue) => setTempYear(itemValue)}
							style={{ flex: 1 }}
						>
							{years.map((year) => (
								<Picker.Item key={year} label={year} value={year} />
							))}
						</Picker>
					</View>

					<View style={styles.buttonContainer}>
						<Button title="Cancel" onPress={onCancel} />
						<Button title="Confirm" onPress={handleConfirm} />
					</View>
				</View>
			</View>
		</Modal>
	);
};

const styles = StyleSheet.create({
	modalOverlay: {
		flex: 1,
		backgroundColor: "rgba(0, 0, 0, 0.5)",
		justifyContent: "center",
		alignItems: "center",
	},
	modalContent: {
		width: "80%",
		backgroundColor: "white",
		padding: 16,
		borderRadius: 10,
	},
	modalTitle: {
		fontSize: 18,
		fontWeight: "bold",
		textAlign: "center",
		marginBottom: 10,
	},
	pickerContainer: {
		flexDirection: "row",
		marginBottom: 20,
	},
	buttonContainer: {
		flexDirection: "row",
		justifyContent: "space-between",
	},
});

export default MonthYearPicker;
