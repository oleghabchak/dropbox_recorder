import { HEIC_BRANDS, HEIF_BRANDS, ImageFormat, SNIFF_BYTES } from '../../model/const/heicTest.const';

const ascii = (bytes: Uint8Array, start: number, end: number) => String.fromCharCode(...bytes.subarray(start, end));

// reads the first bytes, because a picker can rename or retype a file without changing what it is
export const sniffImageFormat = async (blob: Blob): Promise<ImageFormat> => {
	const bytes = new Uint8Array(await blob.slice(0, SNIFF_BYTES).arrayBuffer());

	if (bytes[0] === 0xFF && bytes[1] === 0xD8 && bytes[2] === 0xFF) {
		return ImageFormat.JPEG;
	}

	if (bytes[0] === 0x89 && ascii(bytes, 1, 4) === 'PNG') {
		return ImageFormat.PNG;
	}

	if (ascii(bytes, 4, 8) === 'ftyp') {
		const brand = ascii(bytes, 8, 12);

		if (HEIC_BRANDS.includes(brand)) {
			return ImageFormat.HEIC;
		}

		if (HEIF_BRANDS.includes(brand)) {
			return ImageFormat.HEIF;
		}
	}

	return ImageFormat.UNKNOWN;
};
