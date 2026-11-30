import type { DisplayMode, Platform, RecordingKind } from '../const/recording.const';

export type UploadLinkRequest = {
	kind: RecordingKind;
	extension: string;
	platform: Platform;
	displayMode: DisplayMode;
};

export type UploadLinkResponse = {
	uploadUrl: string;
	fileName: string;
};
