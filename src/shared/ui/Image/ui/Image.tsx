import NextImage, { type ImageProps as NextImageProps } from 'next/image';

import type { CSSProperties } from 'react';

import { classNames } from '@shared/lib/utils/classNames';

import cls from './Image.module.scss';

type ImageProps = {
	className?: string;
	maxWidth?: CSSProperties['maxWidth'];
	fluid?: boolean;
} & NextImageProps;

const Image = (props: ImageProps) => {
	const { className, maxWidth, fluid, ...rest } = props;

	return (
		<div className={classNames(cls.img, {}, [className])} style={{ maxWidth: fluid ? '100%' : maxWidth }}>
			<NextImage {...rest} />
		</div>
	);
};

export default Image;
