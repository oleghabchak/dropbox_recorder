// Written by `public/sw.js`, which cannot import this file: change both together.
export const SHARE_INBOX_CACHE = 'share-inbox';
export const SHARE_INBOX_KEY = '/share-inbox/photo';
export const SHARE_FILE_NAME_HEADER = 'X-File-Name';

export const ShareStatus = {
	LOADING: 'loading',
	READY: 'ready',
	EMPTY: 'empty',
	NO_WORKER: 'no-worker',
	UNSUPPORTED: 'unsupported',
} as const;

export type ShareStatus = (typeof ShareStatus)[keyof typeof ShareStatus];

export const SHARE_STATUS_TEXT: Record<Exclude<ShareStatus, 'ready'>, string> = {
	[ShareStatus.LOADING]: 'Opening the shared photo…',
	[ShareStatus.EMPTY]: 'No shared photo. Open a photo in Gallery, tap Share and pick Recorder.',
	[ShareStatus.NO_WORKER]: 'The photo reached the server, not the app. Open the app once, close it, and share again.',
	[ShareStatus.UNSUPPORTED]: 'This browser cannot receive shared photos.',
};
