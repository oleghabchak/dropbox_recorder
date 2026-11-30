import type { RecordingKind } from '@entities/recording';

import { EXTENSION_BY_MIME, MIME_CANDIDATES } from '../../model/const/recorder.const';

export const getBaseMimeType = (mimeType: string): string => mimeType.split(';')[0].trim().toLowerCase();

// undefined lets the browser choose; the real type is read from `recorder.mimeType` afterwards
export const pickMimeType = (kind: RecordingKind): string | undefined =>
	MIME_CANDIDATES[kind].find(type => MediaRecorder.isTypeSupported(type));

export const getExtension = (mimeType: string): string | undefined => EXTENSION_BY_MIME[getBaseMimeType(mimeType)];
