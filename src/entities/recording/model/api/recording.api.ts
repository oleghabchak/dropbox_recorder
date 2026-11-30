import { endpoints } from '@shared/const/endpoints.const';

import { UPLOAD_TIMEOUT_MS } from '../const/recording.const';
import type { UploadLinkRequest, UploadLinkResponse } from '../types/recording.types';

// Not `request`: the axios client targets the external backend (`baseURL`), sends cookies
// (`withCredentials`) and reloads the page on a 401 — wrong for a same-origin Route Handler, wrong for
// a cross-origin Dropbox upload link, and a reload would drop the recording held in memory.
// The upload uses XHR because `fetch` exposes no upload progress.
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
	uploadFile: (uploadUrl: string, file: Blob, onProgress?: (ratio: number) => void): Promise<void> =>
		new Promise((resolve, reject) => {
			const xhr = new XMLHttpRequest();

			xhr.open('POST', uploadUrl);
			xhr.setRequestHeader('Content-Type', 'application/octet-stream');
			xhr.timeout = UPLOAD_TIMEOUT_MS;
			xhr.upload.onprogress = (event) => {
				if (event.lengthComputable) {
					onProgress?.(event.loaded / event.total);
				}
			};
			xhr.onload = () => {
				if (xhr.status >= 200 && xhr.status < 300) {
					onProgress?.(1);
					resolve();

					return;
				}

				reject(new Error(`Dropbox upload failed with status ${xhr.status}`));
			};
			// a CORS or network failure gives XHR no status and no reason
			xhr.onerror = () => reject(new Error('Dropbox upload did not complete (network or CORS)'));
			xhr.ontimeout = () => reject(new Error('Dropbox upload timed out'));
			xhr.send(file);
		}),
};
