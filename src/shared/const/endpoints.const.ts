const app = {
	DATA: '/api/v1/data',
	DATA_BY_ID: (dataId: string) => `${app.DATA}/${dataId}`,
	INFINITE_DATA: () => `${app.DATA}/infinite`,
} as const;

const recordings = {
	UPLOAD_LINK: '/api/recordings/upload-link',
} as const;

export const endpoints = {
	app,
	recordings,
} as const;
