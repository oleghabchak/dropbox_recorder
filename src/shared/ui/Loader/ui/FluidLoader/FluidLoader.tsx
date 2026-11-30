import { classNames } from '@shared/lib/utils/classNames';

import type { BaseLoaderProps } from '../../model/types/loader.types';
import { DefaultLoader } from '../DefaultLoader/DefaultLoader';

import cls from './FluidLoader.module.scss';

const FluidLoader = ({ className, style, size }: BaseLoaderProps) => (
	<div className={classNames(cls.wrapper, {}, [className])} style={style}>
		<DefaultLoader size={size} />
	</div>
);

export { FluidLoader };