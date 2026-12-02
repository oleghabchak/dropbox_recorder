import { appRoutes } from '@shared/const/routes.const';

// The service worker (`public/sw.js`) answers the share POST on the device, so a request that reaches
// the server means no worker controlled the page. The body (the photo) is never read: it is redirected
// away unopened, so a shared photo is not processed or logged here.
export const POST = (request: Request) => {
	const target = new URL(appRoutes.SHARE, request.url);

	target.searchParams.set('status', 'no-worker');

	return Response.redirect(target, 303);
};
