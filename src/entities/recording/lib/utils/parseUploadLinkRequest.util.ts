import { DisplayMode, PhotoVariant, Platform, UPLOAD_EXTENSIONS, UploadKind } from '../../model/const/recording.const';
import type { UploadLinkRequest } from '../../model/types/recording.types';

const isOneOf = <T extends string>(values: readonly T[], value: unknown): value is T =>
	typeof value === 'string' && (values as readonly string[]).includes(value);

// a variant is optional, and only a photo may carry one
const isValidVariant = (kind: UploadKind, variant: unknown): variant is PhotoVariant | undefined =>
	variant === undefined || (kind === UploadKind.PHOTO && isOneOf(Object.values(PhotoVariant), variant));

export const parseUploadLinkRequest = (body: unknown): UploadLinkRequest | null => {
	if (typeof body !== 'object' || body === null) {
		return null;
	}

	const { kind, extension, platform, displayMode, variant } = body as Record<string, unknown>;

	if (
		!isOneOf(Object.values(UploadKind), kind)
		|| !isOneOf(UPLOAD_EXTENSIONS[kind], extension)
		|| !isOneOf(Object.values(Platform), platform)
		|| !isOneOf(Object.values(DisplayMode), displayMode)
		|| !isValidVariant(kind, variant)
	) {
		return null;
	}

	return variant ? { kind, extension, platform, displayMode, variant } : { kind, extension, platform, displayMode };
};
