const BYTES_IN_KB = 1024;

export const formatSize = (bytes: number): string => {
	const kilobytes = bytes / BYTES_IN_KB;

	return kilobytes < BYTES_IN_KB ? `${Math.round(kilobytes)} KB` : `${(kilobytes / BYTES_IN_KB).toFixed(1)} MB`;
};
