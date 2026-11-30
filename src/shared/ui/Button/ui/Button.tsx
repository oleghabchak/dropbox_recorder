import type { ButtonHTMLAttributes, ComponentPropsWithRef, ElementType } from 'react';

import { type Additional, classNames, type Mods } from '@shared/lib/utils/classNames';

import type { ButtonSize, ButtonVariant } from '../model/types/button.types';

import cls from './Button.module.scss';

type ButtonProps<T extends ElementType = 'button'> = {
	as?: T;
	className?: string;
	variant?: ButtonVariant;
	size?: ButtonSize;
	fluid?: boolean;
} & ButtonHTMLAttributes<HTMLButtonElement> & ComponentPropsWithRef<T>;

const Button = <T extends ElementType = 'button'>(props: ButtonProps<T>) => {
	const {
		className,
		children,
		as,
		ref,
		variant = 'black',
		size = 'm',
		fluid,
		type = 'button',
		...otherProps
	} = props;
	const Component = as || 'button';

	const mods: Mods = {
		[cls.fluid]: fluid,
	};

	const additional: Additional = [
		className,
		cls[`size-${size}`],
		cls[variant],
	];

	const componentProps = {
		...(Component === 'button' ? { type } : {}),
		...otherProps,
	};

	return (
		<Component ref={ref} className={classNames(cls.btn, mods, additional)} {...componentProps}>
			{children}
		</Component>
	);
};

export default Button;
