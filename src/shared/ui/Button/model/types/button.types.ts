import type { SizePreset } from '@shared/types/sizes.types';
import type { BaseColorTheme } from '@shared/types/themes.types';

export type ButtonVariant = BaseColorTheme | 'clear' | 'outline';

export type ButtonSize = SizePreset | 'custom';
