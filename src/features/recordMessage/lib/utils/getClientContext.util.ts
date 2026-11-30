import { DisplayMode, Platform } from '@entities/recording';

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

export const getClientContext = () => {
	const isStandalone = window.matchMedia('(display-mode: standalone)').matches
		|| (navigator as StandaloneNavigator).standalone === true;

	return {
		platform: getPlatform(navigator.userAgent),
		displayMode: isStandalone ? DisplayMode.STANDALONE : DisplayMode.BROWSER,
	};
};
