import { getDropboxEnv } from '@shared/config/env/serverEnv.config';

import 'server-only';

const TOKEN_URL = 'https://api.dropboxapi.com/oauth2/token';
const UPLOAD_LINK_URL = 'https://api.dropboxapi.com/2/files/get_temporary_upload_link';
const ERROR_BODY_LIMIT = 300;

type TokenResponse = { 'access_token': string };
type UploadLinkResponse = { link: string };

// Dropbox error bodies carry an error summary, never a credential; request bodies are not logged
const assertOk = async (response: Response, endpoint: string) => {
	if (!response.ok) {
		const summary = (await response.text()).slice(0, ERROR_BODY_LIMIT);

		throw new Error(`Dropbox ${endpoint} failed with status ${response.status}: ${summary}`);
	}
};

const getAccessToken = async (): Promise<string> => {
	const { APP_KEY, APP_SECRET, REFRESH_TOKEN } = getDropboxEnv();
	const response = await fetch(TOKEN_URL, {
		method: 'POST',
		body: new URLSearchParams([
			['grant_type', 'refresh_token'],
			['refresh_token', REFRESH_TOKEN],
			['client_id', APP_KEY],
			['client_secret', APP_SECRET],
		]),
		cache: 'no-store',
	});

	await assertOk(response, 'oauth2/token');

	const data = await response.json() as TokenResponse;

	return data['access_token'];
};

const createTemporaryUploadLink = async (path: string, durationSec: number): Promise<string> => {
	const accessToken = await getAccessToken();
	const response = await fetch(UPLOAD_LINK_URL, {
		method: 'POST',
		headers: {
			'Authorization': `Bearer ${accessToken}`,
			'Content-Type': 'application/json',
		},
		body: JSON.stringify({
			'commit_info': { path, mode: 'add', autorename: true },
			duration: durationSec,
		}),
		cache: 'no-store',
	});

	await assertOk(response, 'files/get_temporary_upload_link');

	const { link } = await response.json() as UploadLinkResponse;

	return link;
};

export const dropboxApi = {
	createTemporaryUploadLink,
};
