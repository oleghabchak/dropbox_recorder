import { appRoutes } from '@shared/const/routes.const';

/**
 * Route config policy consumed by `src/proxy.ts`.
 *
 * Secure-by-default: every route is PRIVATE unless it is listed in `public` or `guestOnly`.
 * Matching is prefix-aware — `/dashboard` also covers `/dashboard/settings`, while `/` matches only `/`.
 *
 * Add a page:
 *   • public  (landing, marketing) → add its path to `public`
 *   • private (dashboard, account) → do nothing, it is protected automatically
 *   • guest-only (login, sign-up)  → add its path to `guestOnly`
 *
 * NOTE: `redirectUnauthenticated` / `redirectAuthenticated` must point to a reachable route
 * (one that is `public` or `guestOnly`), otherwise you create a redirect loop.
 */
export const routerConfig = {
	public: [appRoutes.HOME, appRoutes.SHARE, appRoutes.HEIC_TEST] as string[],
	guestOnly: [] as string[],
	redirectUnauthenticated: appRoutes.HOME,
	redirectAuthenticated: appRoutes.HOME,
} as const;
