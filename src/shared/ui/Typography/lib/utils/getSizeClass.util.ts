import type { TextElement, TextSize, TextSizePreset } from '../../model/types/typography.types';

const DEFAULT_TITLE_SIZE: TextSizePreset = 'l';
const DEFAULT_TEXT_SIZE: TextSizePreset = 'm';

// `typeof x === 'string'` is the discriminator: every scalar form of these unions is a string literal
// and every per-element form is an object, so no discriminant field is needed
export const getSizeClass = (element: TextElement, size?: TextSize): TextSizePreset => {
	if (!size) return element === 'title' ? DEFAULT_TITLE_SIZE : DEFAULT_TEXT_SIZE;

	if (typeof size === 'string') return size;

	// per-key fallback, so `size={{ title: 'l' }}` leaves the text on its own default, not `undefined`
	return size[element] || (element === 'title' ? DEFAULT_TITLE_SIZE : DEFAULT_TEXT_SIZE);
};
