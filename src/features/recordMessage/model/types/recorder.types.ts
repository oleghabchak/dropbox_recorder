import type { UploadLinkRequest } from '@entities/recording';

export type Recording = Pick<UploadLinkRequest, 'kind' | 'platform' | 'displayMode'> & {
	blob: Blob;
	url: string;
	mimeType: string;
	extension: string | undefined;
	durationMs: number;
};

export type SendRecordingVariables = UploadLinkRequest & { blob: Blob };
