export const envConfig = {
	NODE_ENV: process.env.NODE_ENV || 'development',
	BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL || '',
} as const;