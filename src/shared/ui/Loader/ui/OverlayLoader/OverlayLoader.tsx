import { classNames } from '@shared/lib/utils/classNames';

import type { BaseLoaderProps } from '../../model/types/loader.types';
import { DefaultLoader } from '../DefaultLoader/DefaultLoader';

import cls from './OverlayLoader.module.scss';

const OverlayLoader = ({ className, style, size }: BaseLoaderProps) => (
	<div className={classNames(cls.overlay, {}, [className])} style={style}>
		<DefaultLoader size={size} />
	</div>
);

export { OverlayLoader };