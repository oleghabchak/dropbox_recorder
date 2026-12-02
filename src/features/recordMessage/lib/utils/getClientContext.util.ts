import { getUploadContext } from '@entities/recording';

import type { Browser } from '../../model/types/recorder.types';

// iOS Chrome reports `CriOS`; browsers that wrap Chrome or Safari have their own settings screens
const getBrowser = (userAgent: string): Browser => {
	if (/FxiOS|EdgiOS|Edg\/|SamsungBrowser|OPR\//.test(userAgent)) {
		return 'other';
	}

	if (/CriOS|Chrome/.test(userAgent)) {
		return 'chrome';
	}

	return /Safari/.test(userAgent) ? 'safari' : 'other';
};

export const getClientContext = () => ({
	...getUploadContext(),
	browser: getBrowser(navigator.userAgent),
});
