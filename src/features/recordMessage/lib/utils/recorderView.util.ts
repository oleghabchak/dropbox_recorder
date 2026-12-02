import { formatSize } from '@shared/lib/utils/formatSize';

import { RecorderPhase, RecorderView, UPLOAD_KEEP_OPEN, UPLOAD_KEPT_NOTE } from '../../model/const/recorder.const';
import type { Recording, RecordingDetail, SendRecordingVariables, UploadStage } from '../../model/types/recorder.types';
import { formatDuration } from './formatRecording.util';

type SendState = {
	isPending: boolean;
	isSuccess: boolean;
	isError: boolean;
};

export const getRecorderView = (hasRecording: boolean, send: SendState): RecorderView => {
	if (!hasRecording) {
		return RecorderView.CAPTURE;
	}

	if (send.isPending) {
		return RecorderView.UPLOADING;
	}

	if (send.isSuccess) {
		return RecorderView.PLACED;
	}

	return send.isError ? RecorderView.FAILED : RecorderView.REVIEW;
};

export const isUploadStage = (view: RecorderView): view is UploadStage =>
	view === RecorderView.UPLOADING || view === RecorderView.PLACED || view === RecorderView.FAILED;

export const getUploadDetail = (stage: UploadStage, fileName?: string, errorMessage?: string): string => {
	if (stage === RecorderView.PLACED) {
		return fileName ?? '';
	}

	return stage === RecorderView.FAILED ? `${errorMessage ?? 'Unknown error'}. ${UPLOAD_KEPT_NOTE}` : UPLOAD_KEEP_OPEN;
};

export const getRecordingDetails = (recording: Recording): RecordingDetail[] => [
	{ label: 'Format', value: recording.mimeType || 'unknown' },
	{ label: 'Size', value: formatSize(recording.blob.size) },
	{ label: 'Duration', value: formatDuration(recording.durationMs) },
	{ label: 'Mode', value: recording.displayMode },
	{ label: 'Platform', value: recording.platform },
];

export const getCaptureCaption = (phase: RecorderPhase, isVideoWithoutCamera: boolean): string => {
	if (phase === RecorderPhase.REQUESTING) {
		return 'Waiting for permission…';
	}

	if (phase === RecorderPhase.RECORDING) {
		return 'Tap to stop';
	}

	return isVideoWithoutCamera ? 'Turn on the camera first' : 'Tap to record';
};

export const toSendVariables = (recording: Recording): SendRecordingVariables | null => {
	const { blob, kind, extension, platform, displayMode } = recording;

	return extension ? { blob, kind, extension, platform, displayMode } : null;
};
