import { RecordingKind } from '@entities/recording';

import {
	type FacingMode,
	MEDIA_ERROR_MESSAGES,
	PERMISSION_ERRORS,
	VIDEO_BITS_PER_SECOND,
	VIDEO_CONSTRAINTS,
} from '../../model/const/recorder.const';
import type { RecorderError } from '../../model/types/recorder.types';
import { getPermissionHelpKey } from './permissionHelp.util';
import { pickMimeType } from './recordingFormat.util';

export const openStream = (kind: RecordingKind, facingMode: FacingMode) =>
	navigator.mediaDevices.getUserMedia({
		audio: true,
		video: kind === RecordingKind.VIDEO ? { ...VIDEO_CONSTRAINTS, facingMode } : false,
	});

export const stopStream = (stream: MediaStream | null) => {
	stream?.getTracks().forEach(track => track.stop());
};

// labels and the full list are only available after permission, so call this once a stream is open
export const hasMultipleCameras = async (): Promise<boolean> => {
	const devices = await navigator.mediaDevices.enumerateDevices();

	return devices.filter(device => device.kind === 'videoinput').length > 1;
};

export const createRecorder = (stream: MediaStream, kind: RecordingKind) => {
	const mimeType = pickMimeType(kind);
	const recorder = new MediaRecorder(stream, {
		mimeType,
		videoBitsPerSecond: kind === RecordingKind.VIDEO ? VIDEO_BITS_PER_SECOND : undefined,
	});

	return { recorder, mimeType };
};

// the error name stays visible: the test report needs the exact failure per device
export const toRecorderError = (error: unknown): RecorderError => {
	const name = error instanceof Error ? error.name : 'UnknownError';

	return {
		name,
		message: MEDIA_ERROR_MESSAGES[name] ?? 'Recording failed.',
		isPermission: PERMISSION_ERRORS.includes(name),
		helpKey: getPermissionHelpKey(),
	};
};
