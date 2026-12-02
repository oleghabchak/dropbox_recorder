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

// Everything the upload link accepts. `photo` is kept out of `RecordingKind`, because the recorder's
// Voice/Video switch renders every value of that enum.
export const UploadKind = {
	...RecordingKind,
	PHOTO: 'photo',
} as const;

export type UploadKind = (typeof UploadKind)[keyof typeof UploadKind];

// which file input of the HEIC test picked a photo; it goes into the Dropbox file name
export const PhotoVariant = {
	A: 'A',
	B: 'B',
	C: 'C',
} as const;

export type PhotoVariant = (typeof PhotoVariant)[keyof typeof PhotoVariant];

export const UPLOAD_EXTENSIONS: Record<UploadKind, readonly string[]> = {
	[UploadKind.VOICE]: ['m4a', 'webm', 'ogg'],
	[UploadKind.VIDEO]: ['mp4', 'webm'],
	[UploadKind.PHOTO]: ['heic', 'heif', 'jpg', 'jpeg', 'png'],
};

export const RECORDINGS_FOLDER = '/recordings';

export const UPLOAD_LINK_TTL_SEC = 300;

export const UPLOAD_TIMEOUT_MS = 120_000;
