const MS_IN_SECOND = 1000;
const BYTES_IN_KB = 1024;

const pad = (value: number) => String(value).padStart(2, '0');

export const formatDuration = (ms: number): string => {
	const totalSeconds = Math.floor(ms / MS_IN_SECOND);

	return `${Math.floor(totalSeconds / 60)}:${pad(totalSeconds % 60)}`;
};

export const formatSize = (bytes: number): string => {
	const kilobytes = bytes / BYTES_IN_KB;

	return kilobytes < BYTES_IN_KB ? `${Math.round(kilobytes)} KB` : `${(kilobytes / BYTES_IN_KB).toFixed(1)} MB`;
};

export const formatClock = (timestamp: number): string => {
	const date = new Date(timestamp);

	return `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
};

export const formatPercent = (ratio: number): string => `${Math.round(Math.min(1, Math.max(0, ratio)) * 100)}%`;
