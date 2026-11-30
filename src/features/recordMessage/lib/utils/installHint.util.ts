import { DisplayMode, Platform } from '@entities/recording';

import { INSTALL_HINT_STORAGE_KEY } from '../../model/const/recorder.const';
import type { InstallHintKey } from '../../model/types/recorder.types';
import { getClientContext } from './getClientContext.util';

// storage can throw in private modes; a hint that cannot remember its dismissal just shows again
const readDismissed = (): boolean => {
	try {
		return window.localStorage.getItem(INSTALL_HINT_STORAGE_KEY) === '1';
	} catch {
		return false;
	}
};

export const getInstallHintKey = (): InstallHintKey | null => {
	const { platform, displayMode } = getClientContext();

	if (displayMode === DisplayMode.STANDALONE || readDismissed()) {
		return null;
	}

	if (platform === Platform.IOS) {
		return 'ios';
	}

	return platform === Platform.ANDROID ? 'android' : null;
};

export const dismissInstallHint = () => {
	try {
		window.localStorage.setItem(INSTALL_HINT_STORAGE_KEY, '1');
	} catch {
		// the dismissal is kept in component state for this visit
	}
};

export const subscribeToStorage = (onChange: () => void) => {
	window.addEventListener('storage', onChange);

	return () => window.removeEventListener('storage', onChange);
};

export const getServerInstallHintKey = (): InstallHintKey | null => null;
