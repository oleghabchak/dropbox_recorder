export const LogLevel = {
	INFO: 'info',
	SUCCESS: 'success',
	ERROR: 'error',
} as const;

export type LogLevel = (typeof LogLevel)[keyof typeof LogLevel];

export const MAX_LOG_ENTRIES = 50;

export const LOG_PREVIEW_COUNT = 4;

export const COPIED_FEEDBACK_MS = 1600;

export const LOG_LEVEL_LABELS: Record<LogLevel, string> = {
	[LogLevel.INFO]: 'Info',
	[LogLevel.SUCCESS]: 'Success',
	[LogLevel.ERROR]: 'Error',
};
