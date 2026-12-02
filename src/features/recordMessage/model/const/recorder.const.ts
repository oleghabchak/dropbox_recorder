import { RecordingKind } from '@entities/recording';

// MP4 first: Dropbox web preview plays .m4a/.mp4 and does not list .webm
export const MIME_CANDIDATES: Record<RecordingKind, readonly string[]> = {
	[RecordingKind.VOICE]: ['audio/mp4;codecs=mp4a.40.2', 'audio/mp4', 'audio/webm;codecs=opus', 'audio/webm'],
	[RecordingKind.VIDEO]: [
		'video/mp4;codecs=avc1,mp4a.40.2',
		'video/mp4',
		'video/webm;codecs=vp9,opus',
		'video/webm;codecs=vp8,opus',
		'video/webm',
	],
};

export const EXTENSION_BY_MIME: Record<string, string> = {
	'audio/mp4': 'm4a',
	'audio/x-m4a': 'm4a',
	'video/mp4': 'mp4',
	'audio/webm': 'webm',
	'video/webm': 'webm',
	'audio/ogg': 'ogg',
};

export const FacingMode = {
	USER: 'user',
	ENVIRONMENT: 'environment',
} as const;

export type FacingMode = (typeof FacingMode)[keyof typeof FacingMode];

export const VIDEO_CONSTRAINTS: MediaTrackConstraints = {
	width: { ideal: 1280 },
	height: { ideal: 720 },
};

export const MAX_DURATION_MS: Record<RecordingKind, number> = {
	[RecordingKind.VOICE]: 180_000,
	[RecordingKind.VIDEO]: 60_000,
};

export const VIDEO_BITS_PER_SECOND = 2_500_000;

// one tick drives the timer and samples the level for the review waveform
export const SAMPLE_TICK_MS = 80;

export const WAVEFORM_BARS = 56;

export const LEVEL_METER = {
	FFT_SIZE: 1024,
	SAMPLE_MS: 60,
	GAIN: 1.8,
	BAR_WIDTH: 4,
	BAR_GAP: 3,
	MIN_BAR: 2,
} as const;

export const METER_STYLE = {
	color: '#fff',
	faintColor: 'rgb(255 255 255 / 18%)',
	barWidth: LEVEL_METER.BAR_WIDTH,
	gap: LEVEL_METER.BAR_GAP,
	minBar: LEVEL_METER.MIN_BAR,
} as const;

export const LEVEL_HISTORY_LIMIT = 240;

export const MEDIA_ERROR_MESSAGES: Record<string, string> = {
	NotAllowedError: 'Permission to use the microphone or camera was denied.',
	NotFoundError: 'No microphone or camera was found.',
	NotReadableError: 'The microphone or camera is in use by another app.',
	OverconstrainedError: 'The camera does not support the requested settings.',
	SecurityError: 'Recording is blocked on this page (HTTPS is required).',
	NotSupportedError: 'This browser cannot record this format.',
};

export const PERMISSION_ERRORS: readonly string[] = ['NotAllowedError', 'SecurityError'];

export const RecorderPhase = {
	IDLE: 'idle',
	REQUESTING: 'requesting',
	READY: 'ready',
	RECORDING: 'recording',
} as const;

export type RecorderPhase = (typeof RecorderPhase)[keyof typeof RecorderPhase];

export const RecorderView = {
	CAPTURE: 'capture',
	REVIEW: 'review',
	UPLOADING: 'uploading',
	PLACED: 'placed',
	FAILED: 'failed',
} as const;

export type RecorderView = (typeof RecorderView)[keyof typeof RecorderView];

export const KIND_LABELS: Record<RecordingKind, string> = {
	[RecordingKind.VOICE]: 'Voice',
	[RecordingKind.VIDEO]: 'Video',
};

export const KIND_TITLES: Record<RecordingKind, string> = {
	[RecordingKind.VOICE]: 'Voice message',
	[RecordingKind.VIDEO]: 'Video message',
};

export const UPLOAD_TITLES = {
	[RecorderView.UPLOADING]: 'Uploading to Dropbox',
	[RecorderView.PLACED]: 'Placed in Dropbox',
	[RecorderView.FAILED]: 'Upload failed',
} as const;

export const INSTALL_HINT_STORAGE_KEY = 'recorder.installHintDismissed';

export const INSTALL_HINTS = {
	ios: 'Get the app: tap Share, then “Add to Home Screen”.',
	android: 'Get the app: tap ⋮, then “Add to Home screen”.',
} as const;

// the share of the ring left empty while the upload link is still being requested
export const PREPARING_ARC_OFFSET = .72;

export const UPLOAD_PULSE_DELAYS: readonly string[] = ['0s', '0.8s', '1.6s'];

export const UPLOAD_KEEP_OPEN = 'Keep this page open';

export const UPLOAD_KEPT_NOTE = 'Your recording is kept — try again.';
