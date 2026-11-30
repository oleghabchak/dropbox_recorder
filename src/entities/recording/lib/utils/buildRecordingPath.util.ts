import { RECORDINGS_FOLDER } from '../../model/const/recording.const';
import type { UploadLinkRequest } from '../../model/types/recording.types';

export const buildRecordingPath = (request: UploadLinkRequest, now: Date = new Date()) => {
	const { kind, extension, platform, displayMode } = request;
	const timestamp = now.toISOString().replace(/[:.]/g, '-');
	const fileName = `${timestamp}_${kind}_${platform}_${displayMode}.${extension}`;

	return { fileName, path: `${RECORDINGS_FOLDER}/${fileName}` };
};
