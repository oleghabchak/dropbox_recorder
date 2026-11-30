import {
	buildRecordingPath,
	parseUploadLinkRequest,
	UPLOAD_LINK_TTL_SEC,
	type UploadLinkResponse,
} from '@entities/recording';
import { dropboxApi } from '@shared/api/dropbox.api';

// Open by design (test page, no login): the client sends only allowlisted metadata, the server picks
// the path, and each link is single-use and short-lived. `/api` is outside the proxy matcher.
export const POST = async (request: Request) => {
	const payload = parseUploadLinkRequest(await request.json().catch(() => null));

	if (!payload) {
		return Response.json({ message: 'Invalid recording metadata' }, { status: 400 });
	}

	const { fileName, path } = buildRecordingPath(payload);

	try {
		const uploadUrl = await dropboxApi.createTemporaryUploadLink(path, UPLOAD_LINK_TTL_SEC);

		return Response.json({ uploadUrl, fileName } satisfies UploadLinkResponse);
	} catch (error) {
		console.error(error instanceof Error ? error.message : 'Dropbox upload link failed');

		return Response.json({ message: 'Upload is not available' }, { status: 502 });
	}
};
