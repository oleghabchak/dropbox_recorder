import type { ActivityLogState } from '../types/activityLog.types';

export const selectLogEntries = (state: ActivityLogState) => state.entries;
