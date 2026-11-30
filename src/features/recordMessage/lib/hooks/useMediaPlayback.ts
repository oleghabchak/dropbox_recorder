'use client';

import { type RefObject, useEffect, useState } from 'react';

const MS_IN_SECOND = 1000;

// WebM from MediaRecorder carries no duration (the element reports Infinity), so the measured
// recording length is the fallback
export const useMediaPlayback = (mediaRef: RefObject<HTMLMediaElement | null>, fallbackDurationMs: number) => {
	const [isPlaying, setIsPlaying] = useState(false);
	const [currentTime, setCurrentTime] = useState(0);
	const [mediaDuration, setMediaDuration] = useState(Number.NaN);

	useEffect(() => {
		const media = mediaRef.current;

		if (!media) {
			return undefined;
		}

		let frame = 0;
		const tick = () => {
			setCurrentTime(media.currentTime);
			frame = window.requestAnimationFrame(tick);
		};
		const handlePlay = () => {
			setIsPlaying(true);
			frame = window.requestAnimationFrame(tick);
		};
		const handlePause = () => {
			setIsPlaying(false);
			window.cancelAnimationFrame(frame);
			setCurrentTime(media.currentTime);
		};
		const handleDuration = () => setMediaDuration(media.duration);
		const events: Array<[string, () => void]> = [
			['play', handlePlay],
			['pause', handlePause],
			['ended', handlePause],
			['seeked', handlePause],
			['loadedmetadata', handleDuration],
			['durationchange', handleDuration],
		];

		events.forEach(([name, handler]) => media.addEventListener(name, handler));

		return () => {
			window.cancelAnimationFrame(frame);
			events.forEach(([name, handler]) => media.removeEventListener(name, handler));
		};
	}, [mediaRef]);

	const duration = Number.isFinite(mediaDuration) && mediaDuration > 0
		? mediaDuration
		: fallbackDurationMs / MS_IN_SECOND;

	const toggle = () => {
		const media = mediaRef.current;

		if (!media) {
			return;
		}

		if (media.paused) {
			media.play().catch(() => null);
		} else {
			media.pause();
		}
	};

	const seek = (seconds: number) => {
		if (mediaRef.current) {
			mediaRef.current.currentTime = seconds;
			setCurrentTime(seconds);
		}
	};

	return { isPlaying, currentTime, duration, toggle, seek };
};
