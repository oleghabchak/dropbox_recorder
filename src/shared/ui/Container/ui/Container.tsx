import type { CSSProperties, ReactNode } from 'react';

import { type Additional, classNames, type Mods } from '@shared/lib/utils/classNames';
import type { Display, Orientation } from '@shared/types/layout.types';

import cls from './Container.module.scss';

type ContainerProps = {
	className?: string;
	fluid?: boolean;
	display?: Display;
	orientation?: Orientation;
	style?: CSSProperties;
	children: ReactNode;
};

const Container = (props: ContainerProps) => {
	const { className, fluid, display, orientation, style, children } = props;
	const mods: Mods = {
		[cls.fluid]: fluid,
	};
	const additional: Additional = [
		className,
		...(display ? [cls[display]] : []),
		...(orientation ? [cls[orientation]] : []),
	];

	return (
		<div className={classNames(cls.container, mods, additional)} style={style}>
			{children}
		</div>
	);
};

export default Container;
