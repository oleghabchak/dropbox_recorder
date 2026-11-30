'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

import { RecordingKind } from '@entities/recording';

import { activityLog } from '../../model/api/activityLog.api';
import { LogLevel } from '../../model/const/activityLog.const';
import { type FacingMode, RecorderPhase } from '../../model/const/recorder.const';
import type { CaptureSession, RecorderError } from '../../model/types/recorder.types';
import { createCaptureSession } from '../utils/captureSession.util';
import { openStream, stopStream, toRecorderError } from '../utils/mediaStream.util';

// owns the live capture: the stream, the audio graph and their release
export const useCaptureResources = () => {
	const [phase, setPhase] = useState<RecorderPhase>(RecorderPhase.IDLE);
	const [stream, setStream] = useState<MediaStream | null>(null);
	const [analyser, setAnalyser] = useState<AnalyserNode | null>(null);
	const [error, setError] = useState<RecorderError | null>(null);
	const sessionRef = useRef<CaptureSession>(createCaptureSession());

	// stops the tracks and closes the AudioContext: while either is open, iOS plays through the earpiece
	const releaseCapture = useCallback(() => {
		const { timeoutId, stream: current, audioContext, levels } = sessionRef.current;

		window.clearTimeout(timeoutId);
		stopStream(current);
		audioContext?.close().catch(() => null);
		sessionRef.current = createCaptureSession(levels);
		setStream(null);
		setAnalyser(null);
	}, []);

	const fail = useCallback((failure: unknown) => {
		const recorderError = toRecorderError(failure);

		releaseCapture();
		setPhase(RecorderPhase.IDLE);
		setError(recorderError);
		activityLog.add(LogLevel.ERROR, recorderError.message, recorderError.name);
	}, [releaseCapture]);

	const acquire = useCallback(async (kind: RecordingKind, facing: FacingMode) => {
		setPhase(RecorderPhase.REQUESTING);

		const media = await openStream(kind, facing);
		// iOS ends the tracks when the app goes to the background
		const handleEnded = () => {
			if (sessionRef.current.stream !== media) {
				return;
			}

			activityLog.add(LogLevel.ERROR, 'The system stopped the camera or microphone');

			if (sessionRef.current.recorder?.state === 'recording') {
				sessionRef.current.recorder.stop();

				return;
			}

			releaseCapture();
			setPhase(RecorderPhase.IDLE);
		};

		media.getTracks().forEach(track => track.addEventListener('ended', handleEnded));
		sessionRef.current.stream = media;
		setStream(media);
		activityLog.add(LogLevel.SUCCESS, kind === RecordingKind.VIDEO ? 'Camera and microphone on' : 'Microphone on');

		return media;
	}, [releaseCapture]);

	useEffect(() => releaseCapture, [releaseCapture]);

	return { sessionRef, phase, setPhase, stream, analyser, setAnalyser, error, setError, releaseCapture, fail, acquire };
};
