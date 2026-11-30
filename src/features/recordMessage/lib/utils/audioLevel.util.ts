import { LEVEL_METER } from '../../model/const/recorder.const';

// created inside the tap handler: iOS starts an AudioContext only from a user gesture
export const createAudioContext = (): AudioContext | null => {
	try {
		const context = new AudioContext();

		context.resume().catch(() => null);

		return context;
	} catch {
		return null;
	}
};

// analyser only — never connected to the destination, so the microphone is not played back
export const createLevelAnalyser = (context: AudioContext, stream: MediaStream): AnalyserNode => {
	const analyser = context.createAnalyser();

	analyser.fftSize = LEVEL_METER.FFT_SIZE;
	context.createMediaStreamSource(stream).connect(analyser);

	return analyser;
};

// RMS of the waveform, square-rooted so quiet speech still moves the bars
export const readLevel = (analyser: AnalyserNode, buffer: Uint8Array<ArrayBuffer>): number => {
	analyser.getByteTimeDomainData(buffer);

	let sum = 0;

	for (const value of buffer) {
		const centred = (value - 128) / 128;

		sum += centred * centred;
	}

	return Math.min(1, Math.sqrt(Math.sqrt(sum / buffer.length)) * LEVEL_METER.GAIN);
};
