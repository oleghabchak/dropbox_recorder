// Receives a photo shared from the Android share sheet (manifest `share_target`).
// The photo stays on the device: it is kept in Cache Storage only until the /share page reads it,
// and the page deletes it right after. Nothing is uploaded.
//
// Keep these values in step with `src/features/receiveShare/model/const/shareInbox.const.ts`
// and the `share_target` entry in `src/app/manifest.webmanifest`.
const SHARE_ACTION = '/api/share-target';
const SHARE_PAGE = '/share';
const SHARE_FIELD = 'photo';
const INBOX_CACHE = 'share-inbox';
const INBOX_KEY = '/share-inbox/photo';

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));

const redirectToSharePage = (status) => {
	const url = new URL(SHARE_PAGE, self.location.origin);

	if (status) {
		url.searchParams.set('status', status);
	}

	return Response.redirect(url.href, 303);
};

const receiveShare = async (request) => {
	const form = await request.formData();
	const file = form.get(SHARE_FIELD);

	if (!(file instanceof File)) {
		return redirectToSharePage('empty');
	}

	const cache = await caches.open(INBOX_CACHE);

	await cache.put(INBOX_KEY, new Response(file, {
		headers: {
			'Content-Type': file.type || 'application/octet-stream',
			// a header value must be ASCII, and a file name may not be
			'X-File-Name': encodeURIComponent(file.name),
		},
	}));

	return redirectToSharePage();
};

// only the share POST is handled; every other request goes to the network as before
self.addEventListener('fetch', (event) => {
	const url = new URL(event.request.url);

	if (event.request.method === 'POST' && url.origin === self.location.origin && url.pathname === SHARE_ACTION) {
		event.respondWith(receiveShare(event.request));
	}
});
