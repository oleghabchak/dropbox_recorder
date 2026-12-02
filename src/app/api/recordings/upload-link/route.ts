import {
	buildRecordingPath,
	parseUploadLinkRequest,
	UPLOAD_LINK_TTL_SEC,
	type UploadLinkResponse,
} from '@entities/recording';
import { dropboxApi } from '@shared/api/dropbox.api';
import { serverLog } from '@shared/lib/utils/serverLog';

// Open by design (test page, no login): the client sends only allowlisted metadata, the server picks
// the path, and each link is single-use and short-lived. `/api` is outside the proxy matcher.
export const POST = async (request: Request) => {
	const startedAt = Date.now();
	const body: unknown = await request.json().catch(() => null);
	const payload = parseUploadLinkRequest(body);

	if (!payload) {
		serverLog('warn', 'upload_link.invalid', {
			receivedFields: typeof body === 'object' && body !== null ? Object.keys(body) : [],
		});

		return Response.json({ message: 'Invalid recording metadata' }, { status: 400 });
	}

	const { fileName, path } = buildRecordingPath(payload);

	try {
		const uploadUrl = await dropboxApi.createTemporaryUploadLink(path, UPLOAD_LINK_TTL_SEC);

		serverLog('info', 'upload_link.issued', {
			fileName,
			kind: payload.kind,
			variant: payload.variant,
			platform: payload.platform,
			displayMode: payload.displayMode,
			ms: Date.now() - startedAt,
		});

		return Response.json({ uploadUrl, fileName } satisfies UploadLinkResponse);
	} catch (error) {
		serverLog('error', 'upload_link.failed', {
			reason: error instanceof Error ? error.message : 'unknown',
			ms: Date.now() - startedAt,
		});

		return Response.json({ message: 'Upload is not available' }, { status: 502 });
	}
};
