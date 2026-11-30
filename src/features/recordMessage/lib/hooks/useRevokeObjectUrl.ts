'use client';

import { useEffect } from 'react';

// the cleanup belongs to the URL it releases, so the effect is keyed on it
export const useRevokeObjectUrl = (url: string | undefined) => {
	useEffect(() => () => {
		if (url) {
			URL.revokeObjectURL(url);
		}
	}, [url]);
};
