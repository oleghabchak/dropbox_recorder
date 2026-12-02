import { type NextRequest, NextResponse } from 'next/server';

import { routerConfig } from '@shared/config/router/router.config';
import { cookiesConst } from '@shared/const/cookies.const';

// Prefix-aware match: `/dashboard` covers `/dashboard` and `/dashboard/*`; `/` matches only `/`.
const matchesRoute = (pathname: string, routes: string[]) =>
	routes.some((route) => pathname === route || pathname.startsWith(`${route}/`));

/**
 * Optimistic auth gate. The session is an httpOnly cookie set by the backend on login; the browser
 * sends it automatically (axios `withCredentials: true`) and it is only ever read server-side.
 *
 * This is a pre-filter for UX/redirects — NOT the security boundary. Enforce real authorization
 * close to the data (Server Components / Route Handlers), per the Next.js DAL pattern.
 */
export function proxy(req: NextRequest) {
	const { pathname } = req.nextUrl;
	const isAuthenticated = Boolean(req.cookies.get(cookiesConst.ACCESS_TOKEN)?.value);

	const isPublic = matchesRoute(pathname, routerConfig.public);
	const isGuestOnly = matchesRoute(pathname, routerConfig.guestOnly);
	// Secure-by-default: anything that is neither public nor guest-only is private.
	const isPrivate = !isPublic && !isGuestOnly;

	// Authenticated user on a guest-only page (e.g. /login) → send them into the app.
	if (isGuestOnly && isAuthenticated) {
		return NextResponse.redirect(new URL(routerConfig.redirectAuthenticated, req.url));
	}

	// Unauthenticated user on a private page → send them to the sign-in / public entry point.
	if (isPrivate && !isAuthenticated) {
		return NextResponse.redirect(new URL(routerConfig.redirectUnauthenticated, req.url));
	}

	return NextResponse.next();
}

export const config = {
	// Run on every route except API routes, Next.js internals, metadata files and static assets.
	// `sw.js` is here because a redirect answer makes the service worker registration fail.
	matcher: ['/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt|manifest.webmanifest|sw.js|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)'],
};
