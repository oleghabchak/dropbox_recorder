import type { LogLevel } from '../const/activityLog.const';
import { useActivityLogStore } from '../store/activityLog.store';

// a plain object, like `modalApi`: hooks and mutation callbacks log from outside render
export const activityLog = {
	add: (level: LogLevel, message: string, detail?: string) =>
		useActivityLogStore.getState().add({ level, message, detail }),
};
