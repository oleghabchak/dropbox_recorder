const MS_IN_SECOND = 1000;

const pad = (value: number) => String(value).padStart(2, '0');

export const formatDuration = (ms: number): string => {
	const totalSeconds = Math.floor(ms / MS_IN_SECOND);

	return `${Math.floor(totalSeconds / 60)}:${pad(totalSeconds % 60)}`;
};

export const formatClock = (timestamp: number): string => {
	const date = new Date(timestamp);

	return `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
};

export const formatPercent = (ratio: number): string => `${Math.round(Math.min(1, Math.max(0, ratio)) * 100)}%`;
