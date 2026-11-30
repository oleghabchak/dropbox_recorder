import type { ComponentPropsWithRef, ElementType, ReactNode } from 'react';

import { type Additional, classNames, type Mods } from '@shared/lib/utils/classNames';
import type { SizeToken } from '@shared/types/sizes.types';

import { alignClasses, gapClasses, justifyClasses } from '../../lib/stackClasses';
import type { StackAlign, StackJustify } from '../../model/types/stack.types';

import stackStyles from '../Stack/Stack.module.scss';
import gridStyles from './Grid.module.scss';

export type GridProps<T extends ElementType = 'div'> = {
	as?: T;
	className?: string;
	children: ReactNode;
	justify?: StackJustify;
	align?: StackAlign;
	gap?: SizeToken;
	fluid?: boolean;
} & Omit<ComponentPropsWithRef<T>, 'as'>;

const Grid = <T extends ElementType = 'div'>(props: GridProps<T>) => {
	const {
		as,
		ref,
		className,
		children,
		gap,
		fluid,
		justify = 'stretch',
		align = 'stretch',
		...rest
	} = props;
	const Component = as || 'div';

	const mods: Mods = {
		[stackStyles.fluid]: fluid,
	};
	const additional: Additional = [
		justifyClasses[justify],
		alignClasses[align],
		gap && gapClasses[gap],
		className,
	];

	return (
		<Component ref={ref} className={classNames(gridStyles.grid, mods, additional)} {...rest}>
			{children}
		</Component>
	);
};

export default Grid;
