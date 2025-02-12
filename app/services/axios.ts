import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";

// List of routes where the token shouldn't be attached
const excludedRoutes = ["/auth/login", "/auth/register"];

const axiosInstance = axios.create({
	// baseURL: "https://api.arctiqlabs.in/api/v1", // your base URL here
	baseURL: "https://bcd9-110-226-181-48.ngrok-free.app/api/v1", // your base URL here
});

// Add a request interceptor
axiosInstance.interceptors.request.use(
	async (config) => {
		// Check if the request URL is in the excluded routes
		const isExcluded = excludedRoutes.some((route) =>
			config.url?.includes(route)
		);

		if (!isExcluded) {
			// Attach the token if the route is not in excludedRoutes
			const token = await AsyncStorage.getItem("token"); // Replace with your token storage logic
			if (token) {
				config.headers.Authorization = `Bearer ${token}`;
			}
		}

		return config;
	},
	(error) => {
		// Handle request errors
		return Promise.reject(error);
	}
);

export default axiosInstance;
