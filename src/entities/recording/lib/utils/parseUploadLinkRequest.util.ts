import { DisplayMode, Platform, RECORDING_EXTENSIONS, RecordingKind } from '../../model/const/recording.const';
import type { UploadLinkRequest } from '../../model/types/recording.types';

const isOneOf = <T extends string>(values: readonly T[], value: unknown): value is T =>
	typeof value === 'string' && (values as readonly string[]).includes(value);

export const parseUploadLinkRequest = (body: unknown): UploadLinkRequest | null => {
	if (typeof body !== 'object' || body === null) {
		return null;
	}

	const { kind, extension, platform, displayMode } = body as Record<string, unknown>;

	if (
		!isOneOf(Object.values(RecordingKind), kind)
		|| !isOneOf(RECORDING_EXTENSIONS[kind], extension)
		|| !isOneOf(Object.values(Platform), platform)
		|| !isOneOf(Object.values(DisplayMode), displayMode)
	) {
		return null;
	}

	return { kind, extension, platform, displayMode };
};
