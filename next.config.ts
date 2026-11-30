import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
	turbopack: {
		rules: {
			// Import SVGs as React components (SVGR) — except when imported with the `?url` query,
			// where the condition fails so Turbopack falls back to its default asset handling and
			// returns a `StaticImageData` (with dimensions) suitable for `next/image`.
			'*.svg': {
				condition: { not: { query: /[?&]url(?=&|$)/ } },
				loaders: ['@svgr/webpack'],
				as: '*.js',
			},
		},
	},
};

export default nextConfig;