import type { PermissionHelp, PermissionHelpKey } from '../types/recorder.types';

export const PERMISSION_HELP: Record<PermissionHelpKey, PermissionHelp> = {
	'ios-safari': {
		title: 'Allow the microphone and camera in Safari',
		steps: [
			'Tap aA in the address bar, then Website Settings.',
			'Set Microphone and Camera to Allow.',
			'Tap Try again.',
		],
	},
	'ios-chrome': {
		title: 'Allow the microphone and camera in Chrome',
		steps: [
			'Open iPhone Settings → Apps → Chrome. Turn on Microphone and Camera.',
			'In Chrome, tap the icon left of the address, then Permissions. Allow both.',
			'Tap Try again.',
		],
	},
	'ios-standalone': {
		title: 'Allow the microphone and camera for this app',
		steps: [
			'The Home Screen app asks again each time it opens.',
			'If you tapped Don’t Allow, close the app fully and open it again.',
			'Tap Try again, then tap Allow.',
		],
	},
	'android': {
		title: 'Allow the microphone and camera in Chrome',
		steps: [
			'Tap the icon left of the address, then Permissions.',
			'Or open ⋮ → Settings → Site settings → Microphone and Camera.',
			'Allow this site, then tap Try again.',
		],
	},
	'other': {
		title: 'Allow the microphone and camera',
		steps: [
			'Open the site settings of your browser.',
			'Allow Microphone and Camera for this site.',
			'Tap Try again.',
		],
	},
};
