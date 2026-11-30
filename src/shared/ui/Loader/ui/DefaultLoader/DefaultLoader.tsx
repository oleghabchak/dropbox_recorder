import { classNames } from '@shared/lib/utils/classNames';

import type { BaseLoaderProps } from '../../model/types/loader.types';

import cls from './DefaultLoader.module.scss';

const DefaultLoader = ({ className, style, size = 'm' }: BaseLoaderProps) => (
	<span className={classNames(cls.loader, {}, [className, cls[size]])} style={style} />
);

export { DefaultLoader };