import axios, { type AxiosError } from 'axios';

import { envConfig } from '@shared/config/env/env.config';
import { queryClient } from '@shared/config/reactQuery/queryClient.config';
import { appRoutes } from '@shared/const/routes.const';

export const axiosClient = axios.create({
	baseURL: envConfig.BASE_URL,
	withCredentials: true,
});

axiosClient.interceptors.response.use(
	(response) => response,
	(error: AxiosError) => {
		if (error.response?.status === 401) {
			queryClient.clear();

			// Change the route or update the cache error handling logic if needed
			window.location.href = appRoutes.HOME;

			return Promise.reject(error);
		}

		return Promise.reject(error);
	},
);
