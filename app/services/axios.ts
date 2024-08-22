// src/services/axiosInstance.ts

import axios from "axios";

const axiosInstance = axios.create({
	baseURL: "http://localhost:8080/api/v1", // Replace with your base URL
});

export const configureAxios = (token: string | null) => {
	axiosInstance.interceptors.request.use(
		(config) => {
			// List of routes that should not include the Authorization header
			const excludedRoutes = ["/auth/login", "/auth/register"];

			// Check if the request URL matches any of the excluded routes
			const isExcludedRoute = excludedRoutes.some((route) =>
				config.url?.includes(route)
			);

			// If not excluded, add the Authorization header
			if (token && !isExcludedRoute) {
				config.headers.Authorization = `Bearer ${token}`;
			}

			return config;
		},
		(error) => {
			return Promise.reject(error);
		}
	);
};

export default axiosInstance;
