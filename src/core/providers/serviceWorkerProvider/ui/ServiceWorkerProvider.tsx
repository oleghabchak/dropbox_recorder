'use client';

import { useEffect } from 'react';

/**
 * Registers `public/sw.js`, which receives photos from the Android share sheet. Chrome lists the app
 * there only when it is installed and this worker controls it. `updateViaCache: 'none'` makes the
 * browser check the script on every load, so a changed worker needs no cache headers.
 */
const ServiceWorkerProvider = () => {
	useEffect(() => {
		if (!('serviceWorker' in navigator)) {
			return;
		}

		navigator.serviceWorker
			.register('/sw.js', { scope: '/', updateViaCache: 'none' })
			.catch((error: unknown) => console.error('Service worker registration failed', error));
	}, []);

	return null;
};

export default ServiceWorkerProvider;
