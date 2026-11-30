import { DisplayMode, Platform } from '@entities/recording';

import type { PermissionHelpKey } from '../../model/types/recorder.types';
import { getClientContext } from './getClientContext.util';

export const getPermissionHelpKey = (): PermissionHelpKey => {
	const { platform, displayMode, browser } = getClientContext();

	if (platform === Platform.IOS) {
		if (displayMode === DisplayMode.STANDALONE) {
			return 'ios-standalone';
		}

		return browser === 'chrome' ? 'ios-chrome' : 'ios-safari';
	}

	return platform === Platform.ANDROID ? 'android' : 'other';
};
