import type { SizeToken } from '@shared/types/sizes.types';

import type { FlexDirection, StackAlign, StackJustify } from '../model/types/stack.types';

import flexStyles from '../ui/Flex/Flex.module.scss';
import stackStyles from '../ui/Stack/Stack.module.scss';

export const justifyClasses: Record<StackJustify, string> = {
	start: stackStyles['justify-start'],
	center: stackStyles['justify-center'],
	end: stackStyles['justify-end'],
	between: stackStyles['justify-between'],
	around: stackStyles['justify-around'],
	stretch: stackStyles['justify-stretch'],
};

export const alignClasses: Record<StackAlign, string> = {
	start: stackStyles['align-start'],
	center: stackStyles['align-center'],
	end: stackStyles['align-end'],
	stretch: stackStyles['align-stretch'],
};

export const directionClasses: Record<FlexDirection, string> = {
	row: flexStyles['direction-row'],
	column: flexStyles['direction-column'],
};

export const gapClasses: Record<SizeToken, string> = {
	0: stackStyles['gap-0'],
	2: stackStyles['gap-2'],
	4: stackStyles['gap-4'],
	6: stackStyles['gap-6'],
	8: stackStyles['gap-8'],
	10: stackStyles['gap-10'],
	12: stackStyles['gap-12'],
	14: stackStyles['gap-14'],
	16: stackStyles['gap-16'],
	18: stackStyles['gap-18'],
	20: stackStyles['gap-20'],
	22: stackStyles['gap-22'],
	24: stackStyles['gap-24'],
	26: stackStyles['gap-26'],
	28: stackStyles['gap-28'],
	30: stackStyles['gap-30'],
	32: stackStyles['gap-32'],
	34: stackStyles['gap-34'],
	36: stackStyles['gap-36'],
	38: stackStyles['gap-38'],
	40: stackStyles['gap-40'],
	42: stackStyles['gap-42'],
	44: stackStyles['gap-44'],
	46: stackStyles['gap-46'],
	48: stackStyles['gap-48'],
	50: stackStyles['gap-50'],
	52: stackStyles['gap-52'],
	54: stackStyles['gap-54'],
	56: stackStyles['gap-56'],
	58: stackStyles['gap-58'],
	60: stackStyles['gap-60'],
	62: stackStyles['gap-62'],
	64: stackStyles['gap-64'],
	66: stackStyles['gap-66'],
	68: stackStyles['gap-68'],
	70: stackStyles['gap-70'],
	72: stackStyles['gap-72'],
	74: stackStyles['gap-74'],
	76: stackStyles['gap-76'],
	78: stackStyles['gap-78'],
	80: stackStyles['gap-80'],
	82: stackStyles['gap-82'],
	84: stackStyles['gap-84'],
	86: stackStyles['gap-86'],
	88: stackStyles['gap-88'],
	90: stackStyles['gap-90'],
	92: stackStyles['gap-92'],
	94: stackStyles['gap-94'],
	96: stackStyles['gap-96'],
	98: stackStyles['gap-98'],
	100: stackStyles['gap-100'],
};
