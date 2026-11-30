import type { LogEntry } from '../../model/types/recorder.types';
import { formatClock } from './formatRecording.util';

export const formatLogText = (entries: readonly LogEntry[]): string =>
	entries
		.map(({ at, level, message, detail }) =>
			`${formatClock(at)} ${level.toUpperCase().padEnd(7)} ${message}${detail ? ` · ${detail}` : ''}`)
		.join('\n');
