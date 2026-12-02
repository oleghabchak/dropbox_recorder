import { PhotoVariant } from '@entities/recording';

export const ImageFormat = {
	HEIC: 'HEIC',
	HEIF: 'HEIF',
	JPEG: 'JPEG',
	PNG: 'PNG',
	UNKNOWN: 'unknown',
} as const;

export type ImageFormat = (typeof ImageFormat)[keyof typeof ImageFormat];

// the extension comes from the real format, not from the file name, so Dropbox gets a truthful name
export const FORMAT_EXTENSIONS: Record<ImageFormat, string | undefined> = {
	[ImageFormat.HEIC]: 'heic',
	[ImageFormat.HEIF]: 'heif',
	[ImageFormat.JPEG]: 'jpg',
	[ImageFormat.PNG]: 'png',
	[ImageFormat.UNKNOWN]: undefined,
};

// ISO-BMFF brands: an iPhone photo is usually `heic`; `mif1`/`msf1` are the generic HEIF brands
export const HEIC_BRANDS: readonly string[] = ['heic', 'heix', 'hevc', 'hevx', 'heim', 'heis', 'hevm', 'hevs'];
export const HEIF_BRANDS: readonly string[] = ['mif1', 'msf1'];

export const SNIFF_BYTES = 16;

export const PICKERS = [
	{
		variant: PhotoVariant.A,
		title: 'A · Default',
		hint: 'accept="image/*" — Photo Library, Take Photo or Choose File',
		accept: 'image/*',
	},
	{
		variant: PhotoVariant.B,
		title: 'B · Ask for HEIC',
		hint: 'accept="image/heic,image/heif,image/jpeg,image/png"',
		accept: 'image/heic,image/heif,image/jpeg,image/png',
	},
	{
		variant: PhotoVariant.C,
		title: 'C · Camera',
		hint: 'accept="image/*" capture="environment" — opens the camera',
		accept: 'image/*',
		capture: 'environment',
	},
] as const;

export const UploadStatus = {
	READY: 'ready',
	UPLOADING: 'uploading',
	PLACED: 'placed',
	FAILED: 'failed',
	SKIPPED: 'skipped',
} as const;

export type UploadStatus = (typeof UploadStatus)[keyof typeof UploadStatus];
