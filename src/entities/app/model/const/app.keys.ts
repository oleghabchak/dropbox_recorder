import type { BaseParams } from '@shared/types/api.types';

export const appKeys = {
	base: ['app'],
	data: ['data'],
	dataById: (dataId: string) => [...appKeys.base, ...appKeys.data, dataId],
	infiniteData: (params?: Omit<BaseParams, 'lastCursor'>) => [
		...appKeys.base,
		...appKeys.data,
		'infinite',

		// Pass the necessary parameters for the key
		...(params?.take ? [params.take] : []),
	],
} as const;
