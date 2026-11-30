import { request } from '@shared/api/request';
import { endpoints } from '@shared/const/endpoints.const';
import type { BaseParams, BaseParamsResponse } from '@shared/types/api.types';

export const appApi = {
	getData: (dataId: string): Promise<unknown> => request.get<unknown>(endpoints.app.DATA_BY_ID(dataId)),
	getInfiniteData: (params?: BaseParams): Promise<BaseParamsResponse<unknown[]>> =>
		request.get<BaseParamsResponse<unknown[]>>(endpoints.app.INFINITE_DATA(), { params }),
	postData: (payload: unknown): Promise<unknown> => request.post<unknown>(endpoints.app.DATA, payload),
};