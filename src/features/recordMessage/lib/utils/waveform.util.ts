// peak per bucket, so a short clip is stretched and a long one is condensed to the same bar count
export const downsampleLevels = (levels: readonly number[], count: number): number[] => {
	if (!levels.length) {
		return Array.from({ length: count }, () => 0);
	}

	return Array.from({ length: count }, (_, index) => {
		const from = Math.floor((index * levels.length) / count);
		const to = Math.max(from + 1, Math.floor(((index + 1) * levels.length) / count));

		return Math.max(...levels.slice(from, to));
	});
};

export const toWaveformBars = (levels: readonly number[]) =>
	levels.map((level, index) => ({ id: `bar-${index}`, height: `${Math.max(10, Math.round(level * 100))}%` }));
