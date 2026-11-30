import { LEVEL_METER } from '../../model/const/recorder.const';
import type { CaptureSession } from '../../model/types/recorder.types';

export const createCaptureSession = (levels: number[] = []): CaptureSession => ({
	stream: null,
	audioContext: null,
	analyser: null,
	recorder: null,
	timeoutId: undefined,
	levels,
	buffer: new Uint8Array(LEVEL_METER.FFT_SIZE),
});
