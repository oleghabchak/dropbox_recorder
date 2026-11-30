export const envConfig = {
	NODE_ENV: process.env.NODE_ENV || 'development',
	BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL || '',
	// a view-only shared folder link: public by nature, shown after an upload — see README before setting it
	DROPBOX_FOLDER_URL: process.env.NEXT_PUBLIC_DROPBOX_FOLDER_URL || '',
} as const;
