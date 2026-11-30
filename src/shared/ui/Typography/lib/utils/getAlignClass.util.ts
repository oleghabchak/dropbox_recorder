import type { Align } from '@shared/types/layout.types';

import type { TextAlign, TextElement } from '../../model/types/typography.types';

// see `getColorClass`: alignment is inherited too, so an absent prop emits no class
export const getAlignClass = (element: TextElement, align?: TextAlign): Align | undefined => {
	if (!align) return undefined;

	if (typeof align === 'string') return align;

	return align[element];
};
