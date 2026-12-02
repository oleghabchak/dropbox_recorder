import type { PhotoVariant } from '@entities/recording';

import type { ImageFormat, UploadStatus } from '../const/heicTest.const';

export type TestRow = {
	id: number;
	variant: PhotoVariant;
	file: File;
	// what the browser reports, kept apart from what the bytes say
	reportedType: string;
	format: ImageFormat;
	status: UploadStatus;
	result?: string;
};
