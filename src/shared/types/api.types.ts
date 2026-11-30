export interface BaseParams {
	lastCursor?: string;
	take?: number;
}

export interface BaseParamsResponse<T = unknown> {
	data: T;
	meta: {
		hasNext: boolean;
		lastCursor: string;
		take: number;
	};
}
