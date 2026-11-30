import type { Recording } from '../../model/types/recorder.types';
import { getBaseMimeType } from './recordingFormat.util';

export const toShareFile = ({ blob, mimeType, extension, kind }: Recording): File =>
	new File([blob], `${kind}-recording.${extension ?? 'bin'}`, { type: getBaseMimeType(mimeType) });

export const canShareFile = (file: File): boolean =>
	typeof navigator !== 'undefined'
	&& typeof navigator.canShare === 'function'
	&& navigator.canShare({ files: [file] });

export const isShareCancel = (error: unknown): boolean => error instanceof Error && error.name === 'AbortError';
