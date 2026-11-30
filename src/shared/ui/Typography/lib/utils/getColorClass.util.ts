import type { TextColor, TextColorTheme, TextElement } from '../../model/types/typography.types';

// no per-element default, unlike size and weight: `Text`/`Heading` emit no colour class when the prop
// is absent, so the surface the block sits on keeps the colour it already decided
export const getColorClass = (element: TextElement, color?: TextColor): TextColorTheme | undefined => {
	if (!color) return undefined;

	if (typeof color === 'string') return color;

	return color[element];
};
