import { DisplayMode, Platform } from '../../model/const/recording.const';
import type { UploadContext } from '../../model/types/recording.types';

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

// the platform and display mode that go into every upload's file name; browser-only
export const getUploadContext = (): UploadContext => {
	const isStandalone = window.matchMedia('(display-mode: standalone)').matches
		|| (navigator as StandaloneNavigator).standalone === true;

	return {
		platform: getPlatform(navigator.userAgent),
		displayMode: isStandalone ? DisplayMode.STANDALONE : DisplayMode.BROWSER,
	};
};
