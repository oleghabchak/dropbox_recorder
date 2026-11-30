export const RecordingKind = {
	VOICE: 'voice',
	VIDEO: 'video',
} as const;

export type RecordingKind = (typeof RecordingKind)[keyof typeof RecordingKind];

export const DisplayMode = {
	BROWSER: 'browser',
	STANDALONE: 'standalone',
} as const;

export type DisplayMode = (typeof DisplayMode)[keyof typeof DisplayMode];

export const Platform = {
	IOS: 'ios',
	ANDROID: 'android',
	OTHER: 'other',
} as const;

export type Platform = (typeof Platform)[keyof typeof Platform];

export const RECORDING_EXTENSIONS: Record<RecordingKind, readonly string[]> = {
	[RecordingKind.VOICE]: ['m4a', 'webm', 'ogg'],
	[RecordingKind.VIDEO]: ['mp4', 'webm'],
};

export const RECORDINGS_FOLDER = '/recordings';

export const UPLOAD_LINK_TTL_SEC = 300;

export const UPLOAD_TIMEOUT_MS = 120_000;
