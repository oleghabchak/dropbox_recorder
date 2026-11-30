import type { CSSProperties } from 'react';

import type { SizePreset } from '@shared/types/sizes.types';

export type LoaderTheme = 'default' | 'overlay' | 'fluid';

export type BaseLoaderProps = {
	className?: string;
	style?: CSSProperties;
	size?: SizePreset;
};

export type LoaderProps = {
	theme?: LoaderTheme;
} & BaseLoaderProps;