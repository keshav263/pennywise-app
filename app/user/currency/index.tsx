import React from "react";
import {
	View,
	Text,
	FlatList,
	TouchableOpacity,
	StyleSheet,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Header from "@/components/Header";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/app/store";
import { changeCurrency } from "@/app/reducers/useSettingsSlice";
import CurrencyItem from "@/components/CurrencyItem";
import Button from "@/components/Themed/Button";
import { router } from "expo-router";

const currencyData = [
	{ code: "USD", name: "United States Dollar", flag: "🇺🇸", symbol: "$" },
	{ code: "EUR", name: "Euro", flag: "🇪🇺", symbol: "€" },
	{ code: "JPY", name: "Japanese Yen", flag: "🇯🇵", symbol: "¥" },
	{ code: "INR", name: "Indian Rupee", flag: "🇮🇳", symbol: "₹" },
	{ code: "GBP", name: "British Pound", flag: "🇬🇧", symbol: "£" },
	{ code: "AUD", name: "Australian Dollar", flag: "🇦🇺", symbol: "$" },
	{ code: "CAD", name: "Canadian Dollar", flag: "🇨🇦", symbol: "$" },
	{ code: "CHF", name: "Swiss Franc", flag: "🇨🇭", symbol: "CHF" },
	{ code: "CNY", name: "Chinese Yuan", flag: "🇨🇳", symbol: "¥" },
	{ code: "SEK", name: "Swedish Krona", flag: "🇸🇪", symbol: "kr" },
	{ code: "NZD", name: "New Zealand Dollar", flag: "🇳🇿", symbol: "$" },
	{ code: "MXN", name: "Mexican Peso", flag: "🇲🇽", symbol: "$" },
	{ code: "SGD", name: "Singapore Dollar", flag: "🇸🇬", symbol: "$" },
	{ code: "HKD", name: "Hong Kong Dollar", flag: "🇭🇰", symbol: "$" },
	{ code: "NOK", name: "Norwegian Krone", flag: "🇳🇴", symbol: "kr" },
	{ code: "KRW", name: "South Korean Won", flag: "🇰🇷", symbol: "₩" },
	{ code: "TRY", name: "Turkish Lira", flag: "🇹🇷", symbol: "₺" },
	{ code: "RUB", name: "Russian Ruble", flag: "🇷🇺", symbol: "₽" },
	{ code: "BRL", name: "Brazilian Real", flag: "🇧🇷", symbol: "R$" },
	{ code: "ZAR", name: "South African Rand", flag: "🇿🇦", symbol: "R" },
	{ code: "THB", name: "Thai Baht", flag: "🇹🇭", symbol: "฿" },
	{ code: "MYR", name: "Malaysian Ringgit", flag: "🇲🇾", symbol: "RM" },
	{ code: "IDR", name: "Indonesian Rupiah", flag: "🇮🇩", symbol: "Rp" },
	{ code: "SAR", name: "Saudi Riyal", flag: "🇸🇦", symbol: "﷼" },
	{ code: "PHP", name: "Philippine Peso", flag: "🇵🇭", symbol: "₱" },
	{ code: "PLN", name: "Polish Zloty", flag: "🇵🇱", symbol: "zł" },
	{ code: "ILS", name: "Israeli Shekel", flag: "🇮🇱", symbol: "₪" },
	{
		code: "AED",
		name: "United Arab Emirates Dirham",
		flag: "🇦🇪",
		symbol: "د.إ",
	},
	{ code: "CZK", name: "Czech Koruna", flag: "🇨🇿", symbol: "Kč" },
	{ code: "HUF", name: "Hungarian Forint", flag: "🇭🇺", symbol: "Ft" },
	{ code: "DKK", name: "Danish Krone", flag: "🇩🇰", symbol: "kr" },
	{ code: "ARS", name: "Argentine Peso", flag: "🇦🇷", symbol: "$" },
	{ code: "CLP", name: "Chilean Peso", flag: "🇨🇱", symbol: "$" },
	{ code: "PKR", name: "Pakistani Rupee", flag: "🇵🇰", symbol: "₨" },
	{ code: "EGP", name: "Egyptian Pound", flag: "🇪🇬", symbol: "£" },
	{ code: "NGN", name: "Nigerian Naira", flag: "🇳🇬", symbol: "₦" },
	{ code: "VND", name: "Vietnamese Dong", flag: "🇻🇳", symbol: "₫" },
	{ code: "BDT", name: "Bangladeshi Taka", flag: "🇧🇩", symbol: "৳" },
	{ code: "LKR", name: "Sri Lankan Rupee", flag: "🇱🇰", symbol: "₨" },
	{ code: "KWD", name: "Kuwaiti Dinar", flag: "🇰🇼", symbol: "د.ك" },
	{ code: "QAR", name: "Qatari Riyal", flag: "🇶🇦", symbol: "﷼" },
	{ code: "OMR", name: "Omani Rial", flag: "🇴🇲", symbol: "﷼" },
	{ code: "MAD", name: "Moroccan Dirham", flag: "🇲🇦", symbol: "د.م." },
	{ code: "KZT", name: "Kazakhstani Tenge", flag: "🇰🇿", symbol: "₸" },
	{ code: "COP", name: "Colombian Peso", flag: "🇨🇴", symbol: "$" },
	{ code: "UYU", name: "Uruguayan Peso", flag: "🇺🇾", symbol: "$" },
	{ code: "PEN", name: "Peruvian Sol", flag: "🇵🇪", symbol: "S/" },
	{ code: "BOB", name: "Bolivian Boliviano", flag: "🇧🇴", symbol: "Bs" },
];

export default function SelectCurrency() {
	const dispatch = useDispatch();
	const selectedCurrency = useSelector(
		(state: RootState) => state.settings.currency
	);

	const handleCurrencyChange = (currencyCode: string) => {
		dispatch(changeCurrency(currencyCode));
	};

	return (
		<SafeAreaView style={styles.container}>
			<Header route={null} text="Select Currency" />

			<FlatList
				data={currencyData}
				keyExtractor={(item) => item.code}
				renderItem={({ item }) => (
					<CurrencyItem
						code={item.code}
						flag={item.flag}
						handleCurrencyChange={handleCurrencyChange}
						name={item.name}
						selectedCurrency={selectedCurrency}
						symbol={item.symbol}
					/>
				)}
				contentContainerStyle={styles.listContainer}
			/>
			<Button
				text="Continue"
				loading={false}
				onPress={() => {
					router.replace("/(tabs)/user");
				}}
			/>
		</SafeAreaView>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		paddingHorizontal: 16,
	},
	selectedCurrency: {
		fontSize: 16,
		fontWeight: "bold",
		marginVertical: 12,
	},
	listContainer: {
		paddingVertical: 16,
	},
	currencyItem: {
		padding: 12,
		borderRadius: 8,
		backgroundColor: "#f8f9fa",
		marginBottom: 8,
	},
	selectedItem: {
		backgroundColor: "#e0f7fa",
	},
	currencyText: {
		fontSize: 16,
	},
});
