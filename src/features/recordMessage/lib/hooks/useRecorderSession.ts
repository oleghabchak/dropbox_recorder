'use client';

import { useCallback, useState } from 'react';

import { RecordingKind } from '@entities/recording';
import { formatSize } from '@shared/lib/utils/formatSize';

import { activityLog } from '../../model/api/activityLog.api';
import { LogLevel } from '../../model/const/activityLog.const';
import { FacingMode, MAX_DURATION_MS, RecorderPhase } from '../../model/const/recorder.const';
import type { Recording } from '../../model/types/recorder.types';
import { createAudioContext, readLevel } from '../utils/audioLevel.util';
import { formatDuration } from '../utils/formatRecording.util';
import { hasMultipleCameras } from '../utils/mediaStream.util';
import { startRecorder } from '../utils/startRecorder.util';
import { useCaptureResources } from './useCaptureResources';
import { useRecordingClock } from './useRecordingClock';
import { useRevokeObjectUrl } from './useRevokeObjectUrl';

// the recording workflow on top of the capture resources: start, stop, camera, discard
export const useRecorderSession = () => {
	const {
		sessionRef,
		phase,
		setPhase,
		stream,
		analyser,
		setAnalyser,
		error,
		setError,
		releaseCapture,
		fail,
		acquire,
	} = useCaptureResources();
	const [recording, setRecording] = useState<Recording | null>(null);
	const [facingMode, setFacingMode] = useState<FacingMode>(FacingMode.USER);
	const [canFlip, setCanFlip] = useState(false);

	const sampleLevel = useCallback(() => {
		const { analyser: current, buffer, levels } = sessionRef.current;

		if (current) {
			levels.push(readLevel(current, buffer));
		}
	}, [sessionRef]);
	const elapsedMs = useRecordingClock(phase === RecorderPhase.RECORDING, sampleLevel);

	const prepareCamera = useCallback(async (facing: FacingMode) => {
		releaseCapture();
		setError(null);

		try {
			await acquire(RecordingKind.VIDEO, facing);
			setPhase(RecorderPhase.READY);
			setCanFlip(await hasMultipleCameras());
		} catch (failure) {
			fail(failure);
		}
	}, [acquire, fail, releaseCapture, setError, setPhase]);

	const stop = useCallback(() => {
		const { recorder, timeoutId } = sessionRef.current;

		window.clearTimeout(timeoutId);

		if (recorder?.state === 'recording') {
			recorder.stop();
		}
	}, [sessionRef]);

	const handleDone = useCallback((next: Recording) => {
		releaseCapture();
		setPhase(RecorderPhase.IDLE);
		setRecording(next);
		activityLog.add(
			LogLevel.INFO,
			'Recording stopped',
			`${formatDuration(next.durationMs)} · ${formatSize(next.blob.size)}`,
		);
	}, [releaseCapture, setPhase]);

	const start = useCallback(async (kind: RecordingKind) => {
		setError(null);
		setRecording(null);
		// must run synchronously inside the tap, before the first await
		sessionRef.current.audioContext = createAudioContext();

		try {
			const media = sessionRef.current.stream ?? await acquire(kind, facingMode);
			const { recorder, analyser: levelAnalyser, format } = startRecorder({
				media,
				kind,
				audioContext: sessionRef.current.audioContext,
				getLevels: () => sessionRef.current.levels,
				onDone: handleDone,
			});

			Object.assign(sessionRef.current, { analyser: levelAnalyser, recorder, levels: [] });
			setAnalyser(levelAnalyser);
			setPhase(RecorderPhase.RECORDING);
			activityLog.add(LogLevel.INFO, 'Recording started', format);
			sessionRef.current.timeoutId = window.setTimeout(() => {
				activityLog.add(LogLevel.INFO, 'Time limit reached', formatDuration(MAX_DURATION_MS[kind]));
				stop();
			}, MAX_DURATION_MS[kind]);
		} catch (failure) {
			fail(failure);
		}
	}, [acquire, facingMode, fail, handleDone, sessionRef, setAnalyser, setError, setPhase, stop]);

	const flipCamera = useCallback(() => {
		const next = facingMode === FacingMode.USER ? FacingMode.ENVIRONMENT : FacingMode.USER;

		setFacingMode(next);
		activityLog.add(LogLevel.INFO, 'Camera switched', next === FacingMode.USER ? 'front' : 'back');

		return prepareCamera(next);
	}, [facingMode, prepareCamera]);

	const discard = useCallback((kind: RecordingKind) => {
		setRecording(null);
		setError(null);

		return kind === RecordingKind.VIDEO ? prepareCamera(facingMode) : undefined;
	}, [facingMode, prepareCamera, setError]);

	const release = useCallback(() => {
		releaseCapture();
		setPhase(RecorderPhase.IDLE);
		setRecording(null);
		setError(null);
	}, [releaseCapture, setError, setPhase]);

	useRevokeObjectUrl(recording?.url);

	return {
		phase, stream, analyser, recording, elapsedMs, error, facingMode, canFlip,
		start, stop, flipCamera, discard, release,
		clearError: () => setError(null),
		prepareCamera: () => prepareCamera(facingMode),
	};
};

export type RecorderSession = ReturnType<typeof useRecorderSession>;
