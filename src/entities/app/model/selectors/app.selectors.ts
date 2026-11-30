import type { AppActions, AppState } from '../types/store.types';

export const selectCount = (state: AppState) => state.count;
export const selectIncrease = (state: AppActions) => state.increase;
export const selectDecrease = (state: AppActions) => state.decrease;
export const selectReset = (state: AppActions) => state.reset;
