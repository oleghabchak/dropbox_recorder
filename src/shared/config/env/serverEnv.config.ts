import 'server-only';

const readRequired = (name: string): string => {
	const value = process.env[name];

	if (!value) {
		throw new Error(`Missing server env var: ${name}`);
	}

	return value;
};

// read per call, not at module load, so `next build` does not need the secrets
export const getDropboxEnv = () => ({
	APP_KEY: readRequired('DROPBOX_APP_KEY'),
	APP_SECRET: readRequired('DROPBOX_APP_SECRET'),
	REFRESH_TOKEN: readRequired('DROPBOX_REFRESH_TOKEN'),
});
