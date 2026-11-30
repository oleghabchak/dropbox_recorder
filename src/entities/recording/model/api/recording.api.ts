import { endpoints } from '@shared/const/endpoints.const';

import type { UploadLinkRequest, UploadLinkResponse } from '../types/recording.types';

// `fetch`, not `request`: the axios client targets the external backend (`baseURL`), sends cookies
// (`withCredentials`) and reloads the page on a 401 — wrong for a same-origin Route Handler, wrong for
// a cross-origin Dropbox upload link, and a reload would drop the recording held in memory.
export const recordingApi = {
	createUploadLink: async (payload: UploadLinkRequest): Promise<UploadLinkResponse> => {
		const response = await fetch(endpoints.recordings.UPLOAD_LINK, {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify(payload),
		});

		if (!response.ok) {
			throw new Error(`Upload link request failed with status ${response.status}`);
		}

		return response.json() as Promise<UploadLinkResponse>;
	},
	uploadFile: async (uploadUrl: string, file: Blob): Promise<void> => {
		// a CORS or network failure surfaces as a bare TypeError ("Load failed" in Safari)
		const response = await fetch(uploadUrl, {
			method: 'POST',
			headers: { 'Content-Type': 'application/octet-stream' },
			body: file,
			credentials: 'omit',
		}).catch((networkError: unknown) => {
			const reason = networkError instanceof Error ? networkError.message : 'unknown error';

			throw new Error(`Dropbox upload did not complete (network or CORS): ${reason}`);
		});

		if (!response.ok) {
			throw new Error(`Dropbox upload failed with status ${response.status}`);
		}
	},
};
