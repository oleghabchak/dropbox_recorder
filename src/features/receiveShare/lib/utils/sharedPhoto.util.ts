import {
	SHARE_FILE_NAME_HEADER,
	SHARE_INBOX_CACHE,
	SHARE_INBOX_KEY,
	ShareStatus,
} from '../../model/const/shareInbox.const';
import type { SharedPhoto } from '../../model/types/sharedPhoto.types';

export type ShareResult = {
	status: ShareStatus;
	photo?: SharedPhoto;
};

const FALLBACK_NAME = 'photo';

const decodeName = (value: string | null): string => {
	try {
		return value ? decodeURIComponent(value) : FALLBACK_NAME;
	} catch {
		return FALLBACK_NAME;
	}
};

const takeFromInbox = async (): Promise<SharedPhoto | null> => {
	const cache = await caches.open(SHARE_INBOX_CACHE);
	const response = await cache.match(SHARE_INBOX_KEY);

	if (!response) {
		return null;
	}

	const blob = await response.blob();

	// read once: the photo leaves Cache Storage as soon as the page holds it in memory
	await cache.delete(SHARE_INBOX_KEY);

	return { blob, name: decodeName(response.headers.get(SHARE_FILE_NAME_HEADER)), type: blob.type || 'unknown' };
};

// One read per page load. React runs an effect twice in development, and the second run must get the
// same photo rather than the empty inbox the first run left behind.
let pending: Promise<ShareResult> | undefined;

const resolveShare = async (): Promise<ShareResult> => {
	if (new URLSearchParams(window.location.search).get('status') === ShareStatus.NO_WORKER) {
		return { status: ShareStatus.NO_WORKER };
	}

	if (!('caches' in window)) {
		return { status: ShareStatus.UNSUPPORTED };
	}

	const photo = await takeFromInbox();

	return photo ? { status: ShareStatus.READY, photo } : { status: ShareStatus.EMPTY };
};

export const takeSharedPhoto = (): Promise<ShareResult> => {
	pending ??= resolveShare();

	return pending;
};
