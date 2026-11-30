import type { RecordingKind } from '@entities/recording';

import { WAVEFORM_BARS } from '../../model/const/recorder.const';
import type { Recording } from '../../model/types/recorder.types';
import { getClientContext } from './getClientContext.util';
import { getExtension } from './recordingFormat.util';
import { downsampleLevels } from './waveform.util';

type BuildRecordingArgs = {
	kind: RecordingKind;
	chunks: Blob[];
	mimeType: string;
	durationMs: number;
	levels: readonly number[];
};

export const buildRecording = ({ kind, chunks, mimeType, durationMs, levels }: BuildRecordingArgs): Recording => {
	const blob = new Blob(chunks, { type: mimeType });
	const { platform, displayMode } = getClientContext();

	return {
		kind,
		blob,
		url: URL.createObjectURL(blob),
		mimeType,
		extension: getExtension(mimeType),
		durationMs,
		levels: downsampleLevels(levels, WAVEFORM_BARS),
		platform,
		displayMode,
	};
};
