import type { TextElement, TextWeight, TextWeightPreset } from '../../model/types/typography.types';

const DEFAULT_TITLE_WEIGHT: TextWeightPreset = '700';
const DEFAULT_TEXT_WEIGHT: TextWeightPreset = '400';

export const getWeightClass = (element: TextElement, weight?: TextWeight): TextWeightPreset => {
	if (!weight) return element === 'title' ? DEFAULT_TITLE_WEIGHT : DEFAULT_TEXT_WEIGHT;

	if (typeof weight === 'string') return weight;

	return weight[element] || (element === 'title' ? DEFAULT_TITLE_WEIGHT : DEFAULT_TEXT_WEIGHT);
};
