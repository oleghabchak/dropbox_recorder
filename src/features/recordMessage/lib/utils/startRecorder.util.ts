import type { RecordingKind } from '@entities/recording';

import type { Recording } from '../../model/types/recorder.types';
import { createLevelAnalyser } from './audioLevel.util';
import { buildRecording } from './buildRecording.util';
import { createRecorder } from './mediaStream.util';

type StartRecorderArgs = {
	media: MediaStream;
	kind: RecordingKind;
	audioContext: AudioContext | null;
	getLevels: () => readonly number[];
	onDone: (recording: Recording) => void;
};

export const startRecorder = ({ media, kind, audioContext, getLevels, onDone }: StartRecorderArgs) => {
	// browsers also allow audio once capture is live, which rescues a context the tap could not start
	audioContext?.resume().catch(() => null);

	const analyser = audioContext ? createLevelAnalyser(audioContext, media) : null;
	const { recorder, mimeType } = createRecorder(media, kind);
	const chunks: Blob[] = [];
	const startedAt = Date.now();

	recorder.ondataavailable = (event) => {
		if (event.data.size > 0) {
			chunks.push(event.data);
		}
	};
	recorder.onstop = () => onDone(buildRecording({
		kind,
		chunks,
		mimeType: recorder.mimeType || mimeType || '',
		durationMs: Date.now() - startedAt,
		levels: getLevels(),
	}));
	// no timeslice: Safari has dropped data with a timeslice, and the clips are short
	recorder.start();

	return { recorder, analyser, format: recorder.mimeType || mimeType || 'browser default format' };
};
