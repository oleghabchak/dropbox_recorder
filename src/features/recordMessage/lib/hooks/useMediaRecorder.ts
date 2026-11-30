'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

import { RecordingKind } from '@entities/recording';

import {
	ELAPSED_TICK_MS,
	MAX_DURATION_MS,
	MEDIA_CONSTRAINTS,
	RecorderPhase,
	VIDEO_BITS_PER_SECOND,
} from '../../model/const/recorder.const';
import type { Recording } from '../../model/types/recorder.types';
import { getClientContext } from '../utils/getClientContext.util';
import { getMediaErrorMessage, stopStream } from '../utils/mediaStream.util';
import { getExtension, pickMimeType } from '../utils/recordingFormat.util';

export const useMediaRecorder = () => {
	const [phase, setPhase] = useState<RecorderPhase>(RecorderPhase.IDLE);
	const [stream, setStream] = useState<MediaStream | null>(null);
	const [recording, setRecording] = useState<Recording | null>(null);
	const [elapsedMs, setElapsedMs] = useState(0);
	const [error, setError] = useState<string | null>(null);
	const recorderRef = useRef<MediaRecorder | null>(null);
	const streamRef = useRef<MediaStream | null>(null);
	const timeoutRef = useRef<number | undefined>(undefined);

	const release = useCallback(() => {
		stopStream(streamRef.current);
		streamRef.current = null;
		setStream(null);
	}, []);

	const stop = useCallback(() => {
		window.clearTimeout(timeoutRef.current);

		if (recorderRef.current?.state === 'recording') {
			recorderRef.current.stop();
		}
	}, []);

	const start = useCallback(async (kind: RecordingKind) => {
		setError(null);
		setRecording(null);
		setElapsedMs(0);
		setPhase(RecorderPhase.REQUESTING);

		try {
			const media = await navigator.mediaDevices.getUserMedia(MEDIA_CONSTRAINTS[kind]);

			streamRef.current = media;
			setStream(media);

			const mimeType = pickMimeType(kind);
			const recorder = new MediaRecorder(media, {
				mimeType,
				videoBitsPerSecond: kind === RecordingKind.VIDEO ? VIDEO_BITS_PER_SECOND : undefined,
			});
			const chunks: Blob[] = [];
			const startedAt = Date.now();

			recorder.ondataavailable = (event) => {
				if (event.data.size > 0) {
					chunks.push(event.data);
				}
			};
			recorder.onstop = () => {
				const type = recorder.mimeType || mimeType || '';
				const blob = new Blob(chunks, { type });

				// release the mic before playback: while capture is open, iOS routes audio to the earpiece
				release();
				setPhase(RecorderPhase.IDLE);
				setRecording({
					kind,
					blob,
					url: URL.createObjectURL(blob),
					mimeType: type,
					extension: getExtension(type),
					durationMs: Date.now() - startedAt,
					...getClientContext(),
				});
			};

			recorderRef.current = recorder;
			// no timeslice: Safari has dropped data with a timeslice, and the clips are short
			recorder.start();
			setPhase(RecorderPhase.RECORDING);
			timeoutRef.current = window.setTimeout(stop, MAX_DURATION_MS[kind]);
		} catch (startError) {
			release();
			setPhase(RecorderPhase.IDLE);
			setError(getMediaErrorMessage(startError));
		}
	}, [release, stop]);

	const clear = useCallback(() => {
		setRecording(null);
		setError(null);
	}, []);

	useEffect(() => {
		if (phase !== RecorderPhase.RECORDING) {
			return undefined;
		}

		const startedAt = Date.now();
		const intervalId = window.setInterval(() => setElapsedMs(Date.now() - startedAt), ELAPSED_TICK_MS);

		return () => window.clearInterval(intervalId);
	}, [phase]);

	const url = recording?.url;

	useEffect(() => () => {
		if (url) {
			URL.revokeObjectURL(url);
		}
	}, [url]);

	useEffect(() => () => {
		window.clearTimeout(timeoutRef.current);
		stopStream(streamRef.current);
	}, []);

	return { phase, stream, recording, elapsedMs, error, start, stop, clear };
};
