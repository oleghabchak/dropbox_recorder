import type { ComponentPropsWithRef, ElementType, ReactNode } from 'react';

import { type Additional, classNames } from '@shared/lib/utils/classNames';
import type { Align } from '@shared/types/layout.types';

import type { TextColorTheme, TextSizePreset, TextWeightPreset } from '../../model/types/typography.types';

import cls from './Text.module.scss';

// `color` must be omitted: `<p>`/`<span>` carry the legacy HTML `color` attribute typed `string`, and
// without the omit `TextColorTheme` unions with `string`, collapses to it, and every typo compiles.
// `className`/`children` are re-declared because some element types widen them.
export type TextProps<T extends ElementType = 'p'> = {
	as?: T;
	className?: string;
	children?: ReactNode;
	size?: TextSizePreset;
	color?: TextColorTheme;
	weight?: TextWeightPreset;
	align?: Align;
} & Omit<ComponentPropsWithRef<T>, 'as' | 'color' | 'className' | 'children'>;

const Text = <T extends ElementType = 'p'>(props: TextProps<T>) => {
	const {
		as,
		ref,
		className,
		children,
		size = 'm',
		color,
		weight = '400',
		align,
		...rest
	} = props;
	const Component = as || 'p';

	// no colour or alignment class unless asked for: the surface (`.app`, a card, a hover state) has
	// usually already decided, and a default here is a rule the caller would have to out-specify
	const additional: Additional = [
		cls[size],
		color && cls[color],
		cls[`w-${weight}`],
		align && cls[align],
		className,
	];

	// `classNames` does not filter its first argument, so a missing class there would render the
	// literal string `undefined` — everything goes through `additional`, which is filtered
	return (
		<Component ref={ref} className={classNames('', {}, additional)} {...rest}>
			{children}
		</Component>
	);
};

export default Text;
