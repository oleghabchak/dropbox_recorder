import type { AxiosRequestConfig } from 'axios';

import { axiosClient } from '@shared/config/axios/axiosClient.config';

export const request = {
	get: async <T = unknown>(url: string, config?: AxiosRequestConfig): Promise<T> =>
		(await axiosClient.get<T>(url, config)).data,
	post: async <T = unknown>(url: string, payload?: unknown, config?: AxiosRequestConfig): Promise<T> =>
		(await axiosClient.post<T>(url, payload, config)).data,
	put: async <T = unknown>(url: string, payload?: unknown, config?: AxiosRequestConfig): Promise<T> =>
		(await axiosClient.put<T>(url, payload, config)).data,
	patch: async <T = unknown>(url: string, payload?: unknown, config?: AxiosRequestConfig): Promise<T> =>
		(await axiosClient.patch<T>(url, payload, config)).data,
	delete: async <T = unknown>(url: string, config?: AxiosRequestConfig): Promise<T> =>
		(await axiosClient.delete<T>(url, config)).data,
};