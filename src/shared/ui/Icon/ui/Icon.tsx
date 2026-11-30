import type { CSSProperties, ReactNode } from 'react';

import { classNames, type Mods } from '@shared/lib/utils/classNames';

import type { IconSize } from '../model/types/icon.types';

import cls from './Icon.module.scss';

type IconProps = {
	className?: string;
	icon: ReactNode;
	size?: IconSize;
	style?: CSSProperties;
};

const Icon = (props: IconProps) => {
	const { className, icon, size = '14', style } = props;

	const mods: Mods = {
		[cls[`size-${size}`]]: size,
	};

	return <span className={classNames(cls.icon, mods, [className])} style={style}>{icon}</span>;
};

export default Icon;
