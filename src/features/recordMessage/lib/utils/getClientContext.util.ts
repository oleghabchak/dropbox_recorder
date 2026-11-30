import { DisplayMode, Platform } from '@entities/recording';

import type { Browser } from '../../model/types/recorder.types';

// `navigator.standalone` is the iOS-only flag for a Home Screen web app; it is absent from the DOM types
type StandaloneNavigator = Navigator & { standalone?: boolean };

const getPlatform = (userAgent: string): Platform => {
	if (/iPhone|iPad|iPod/.test(userAgent)) {
		return Platform.IOS;
	}

	if (/Android/.test(userAgent)) {
		return Platform.ANDROID;
	}

	return Platform.OTHER;
};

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

export const getClientContext = () => {
	const isStandalone = window.matchMedia('(display-mode: standalone)').matches
		|| (navigator as StandaloneNavigator).standalone === true;

	return {
		platform: getPlatform(navigator.userAgent),
		displayMode: isStandalone ? DisplayMode.STANDALONE : DisplayMode.BROWSER,
		browser: getBrowser(navigator.userAgent),
	};
};
