import 'server-only';

type ServerLogLevel = 'info' | 'warn' | 'error';

// one JSON line per event, so Vercel's log search can filter by `event`; callers pass only
// non-personal fields — never a request body, a token, an IP address or a user agent
export const serverLog = (level: ServerLogLevel, event: string, data: Record<string, unknown> = {}) => {
	const line = JSON.stringify({ level, event, at: new Date().toISOString(), ...data });

	if (level === 'error') {
		console.error(line);

		return;
	}

	if (level === 'warn') {
		console.warn(line);

		return;
	}

	// eslint-disable-next-line no-console -- the single structured info logger; the lint config allows only warn/error
	console.info(line);
};
