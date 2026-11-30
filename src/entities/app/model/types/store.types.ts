export interface AppState {
	count: number;
}

export interface AppActions {
	increase: () => void;
	decrease: () => void;
	reset: () => void;
}
