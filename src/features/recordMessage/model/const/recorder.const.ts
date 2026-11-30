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

export const MEDIA_CONSTRAINTS: Record<RecordingKind, MediaStreamConstraints> = {
	[RecordingKind.VOICE]: { audio: true },
	[RecordingKind.VIDEO]: {
		audio: true,
		video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 720 } },
	},
};

export const MAX_DURATION_MS: Record<RecordingKind, number> = {
	[RecordingKind.VOICE]: 60_000,
	[RecordingKind.VIDEO]: 15_000,
};

export const VIDEO_BITS_PER_SECOND = 2_500_000;

export const ELAPSED_TICK_MS = 250;

export const MEDIA_ERROR_MESSAGES: Record<string, string> = {
	NotAllowedError: 'Permission to use the microphone or camera was denied.',
	NotFoundError: 'No microphone or camera was found.',
	NotReadableError: 'The microphone or camera is in use by another app.',
	OverconstrainedError: 'The camera does not support the requested settings.',
	SecurityError: 'Recording is blocked on this page (HTTPS is required).',
	NotSupportedError: 'This browser cannot record this format.',
};

export const RecorderPhase = {
	IDLE: 'idle',
	REQUESTING: 'requesting',
	RECORDING: 'recording',
} as const;

export type RecorderPhase = (typeof RecorderPhase)[keyof typeof RecorderPhase];

export const KIND_LABELS: Record<RecordingKind, string> = {
	[RecordingKind.VOICE]: 'Voice',
	[RecordingKind.VIDEO]: 'Video',
};
