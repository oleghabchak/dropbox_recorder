import type { LogEntry } from './recorder.types';

export interface ActivityLogState {
	entries: LogEntry[];
	nextId: number;
}

export interface ActivityLogActions {
	add: (entry: Omit<LogEntry, 'id' | 'at'>) => void;
	clear: () => void;
}
