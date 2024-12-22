import { View } from "react-native";
import * as Device from "expo-device";
import React, { useState } from "react";
import {
	BannerAd,
	BannerAdSize,
	TestIds,
} from "react-native-google-mobile-ads";
import { useSelector } from "react-redux";
import { RootState } from "@/app/store";

const androidAdmobBanner = "ca-app-pub-6263272825990039/7149875080";
const productionID = Device.osName === "Android" ? androidAdmobBanner : "";

const RecurringTxnListAd = () => {
	const [isAdLoaded, setIsAdLoaded] = useState<boolean>(false);
	const consentStatus = useSelector(
		(state: RootState) => state.consent.consentStatus
	);

	return (
		<View
			style={{
				backgroundColor: "#f0f0f0",
				width: "100%",
				height: 80,
				borderRadius: 20,
				alignItems: "center",
				justifyContent: "center",
				marginVertical: 5,
			}}
		>
			<BannerAd
				unitId={__DEV__ ? TestIds.BANNER : productionID}
				size={BannerAdSize.ANCHORED_ADAPTIVE_BANNER}
				requestOptions={{
					requestNonPersonalizedAdsOnly: !consentStatus,
				}}
				onAdLoaded={() => setIsAdLoaded(true)}
			/>
		</View>
	);
};

export default RecurringTxnListAd;
