import { MEDIA_ERROR_MESSAGES } from '../../model/const/recorder.const';

export const stopStream = (stream: MediaStream | null) => {
	stream?.getTracks().forEach(track => track.stop());
};

// the error name stays in the message: the test report needs the exact failure per device
export const getMediaErrorMessage = (error: unknown): string => {
	const name = error instanceof Error ? error.name : 'UnknownError';

	return `${MEDIA_ERROR_MESSAGES[name] ?? 'Recording failed.'} (${name})`;
};
