import type { ComponentPropsWithRef, ElementType, ReactNode } from 'react';

import { type Additional, classNames } from '@shared/lib/utils/classNames';
import type { Align } from '@shared/types/layout.types';

import type { TextColorTheme, TextSizePreset, TextWeightPreset } from '../../model/types/typography.types';

// deliberately `Text`'s stylesheet, not a copy: two sheets emitting the same class names would be a
// same-specificity tie resolved by `<link>` order, which changes with the import graph
import cls from '../Text/Text.module.scss';

export type HeadingProps<T extends ElementType = 'h2'> = {
	as?: T;
	className?: string;
	children?: ReactNode;
	size?: TextSizePreset;
	color?: TextColorTheme;
	weight?: TextWeightPreset;
	align?: Align;
} & Omit<ComponentPropsWithRef<T>, 'as' | 'color' | 'className' | 'children'>;

// the same component as `Text` with heading defaults — `as` decides the tag, `size` decides the look,
// so a visually large line that must not be an `<h2>` is `<Text as={'p'} size={'l'}>`
const Heading = <T extends ElementType = 'h2'>(props: HeadingProps<T>) => {
	const { as, ref, className, children, size = 'l', color, weight = '700', align, ...rest } = props;
	const Component = as || 'h2';

	const additional: Additional = [
		cls[size],
		color && cls[color],
		cls[`w-${weight}`],
		align && cls[align],
		className,
	];

	return (
		<Component ref={ref} className={classNames('', {}, additional)} {...rest}>
			{children}
		</Component>
	);
};

export default Heading;
