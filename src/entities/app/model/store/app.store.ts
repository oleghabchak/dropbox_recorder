import { create } from 'zustand';

import type { AppActions, AppState } from '../types/store.types';

const initialState: AppState = {
	count: 0,
};

const useAppStore = create<AppState & AppActions>()(
	(set) => ({
		...initialState,
		increase: () => set((state) => ({ count: state.count + 1 })),
		decrease: () => set((state) => ({ count: state.count - 1 })),
		reset: () => set(initialState),
	}),
);

export { useAppStore };
