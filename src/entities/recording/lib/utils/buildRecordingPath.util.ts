import { RECORDINGS_FOLDER } from '../../model/const/recording.const';
import type { UploadLinkRequest } from '../../model/types/recording.types';

export const buildRecordingPath = (request: UploadLinkRequest, now: Date = new Date()) => {
	const { kind, extension, platform, displayMode, variant } = request;
	const timestamp = now.toISOString().replace(/[:.]/g, '-');
	const label = variant ? `${kind}-${variant}` : kind;
	const fileName = `${timestamp}_${label}_${platform}_${displayMode}.${extension}`;

	return { fileName, path: `${RECORDINGS_FOLDER}/${fileName}` };
};
