import type { ComponentPropsWithRef, ElementType, ReactNode } from 'react';

import { type Additional, classNames, type Mods } from '@shared/lib/utils/classNames';
import type { SizeToken } from '@shared/types/sizes.types';

import { alignClasses, directionClasses, gapClasses, justifyClasses } from '../../lib/stackClasses';
import type { FlexDirection, StackAlign, StackJustify } from '../../model/types/stack.types';

import stackStyles from '../Stack/Stack.module.scss';
import flexStyles from './Flex.module.scss';

export type FlexProps<T extends ElementType = 'div'> = {
	as?: T;
	className?: string;
	children: ReactNode;
	justify?: StackJustify;
	align?: StackAlign;
	direction?: FlexDirection;
	gap?: SizeToken;
	fluid?: boolean;
	grow?: boolean;
	wrap?: boolean;
} & Omit<ComponentPropsWithRef<T>, 'as'>;

const Flex = <T extends ElementType = 'div'>(props: FlexProps<T>) => {
	const {
		as,
		ref,
		className,
		children,
		gap,
		fluid,
		grow,
		wrap,
		justify,
		align,
		direction,
		...rest
	} = props;
	const Component = as || 'div';

	const mods: Mods = {
		[stackStyles.fluid]: fluid,
		[flexStyles.grow]: grow,
		[flexStyles.wrap]: wrap,
	};
	const additional: Additional = [
		justify && justifyClasses[justify],
		align && alignClasses[align],
		direction && directionClasses[direction],
		gap && gapClasses[gap],
		className,
	];

	return (
		<Component ref={ref} className={classNames(flexStyles.flex, mods, additional)} {...rest}>
			{children}
		</Component>
	);
};

export default Flex;
