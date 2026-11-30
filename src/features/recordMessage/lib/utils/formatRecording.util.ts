const MS_IN_SECOND = 1000;
const BYTES_IN_KB = 1024;

export const formatDuration = (ms: number): string => {
	const totalSeconds = Math.floor(ms / MS_IN_SECOND);
	const seconds = String(totalSeconds % 60).padStart(2, '0');

	return `${Math.floor(totalSeconds / 60)}:${seconds}`;
};

export const formatSize = (bytes: number): string => `${Math.round(bytes / BYTES_IN_KB)} KB`;
