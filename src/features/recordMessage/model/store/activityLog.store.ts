import { create } from 'zustand';

import { MAX_LOG_ENTRIES } from '../const/activityLog.const';
import type { ActivityLogActions, ActivityLogState } from '../types/activityLog.types';

const initialState: ActivityLogState = {
	entries: [],
	nextId: 1,
};

const useActivityLogStore = create<ActivityLogState & ActivityLogActions>()(
	(set) => ({
		...initialState,
		add: (entry) => set((state) => ({
			entries: [...state.entries, { ...entry, id: state.nextId, at: Date.now() }].slice(-MAX_LOG_ENTRIES),
			nextId: state.nextId + 1,
		})),
		clear: () => set(initialState),
	}),
);

export { useActivityLogStore };
