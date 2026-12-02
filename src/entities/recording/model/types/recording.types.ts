import type { DisplayMode, PhotoVariant, Platform, UploadKind } from '../const/recording.const';

export type UploadLinkRequest = {
	kind: UploadKind;
	extension: string;
	platform: Platform;
	displayMode: DisplayMode;
	variant?: PhotoVariant;
};

export type UploadLinkResponse = {
	uploadUrl: string;
	fileName: string;
};

export type UploadContext = Pick<UploadLinkRequest, 'platform' | 'displayMode'>;
