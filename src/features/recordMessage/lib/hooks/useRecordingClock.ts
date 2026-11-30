'use client';

import { useEffect, useState } from 'react';

import { SAMPLE_TICK_MS } from '../../model/const/recorder.const';

// a timer keyed on the recording flag; `onTick` must be stable — it samples the level each tick
export const useRecordingClock = (isRunning: boolean, onTick: () => void) => {
	const [elapsedMs, setElapsedMs] = useState(0);

	useEffect(() => {
		if (!isRunning) {
			return undefined;
		}

		const startedAt = Date.now();
		const intervalId = window.setInterval(() => {
			setElapsedMs(Date.now() - startedAt);
			onTick();
		}, SAMPLE_TICK_MS);

		return () => {
			window.clearInterval(intervalId);
			setElapsedMs(0);
		};
	}, [isRunning, onTick]);

	return elapsedMs;
};
