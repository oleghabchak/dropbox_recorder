import Link from 'next/link';

import { classNames } from '@shared/lib/utils/classNames';

import cls from './Logo.module.scss';

type LogoProps = {
	className?: string;
	to?: string;
};

const Logo = ({ className, to }: LogoProps) => {
	if (!to) {
		return (
			<span className={classNames(cls.logo, {}, [className])}>
				{/* Put your logo here */}
				LOGO
			</span>
		);
	}

	return (
		<Link href={to} className={classNames(cls.logo, {}, [className])}>
			{/* Put your logo here */}
			LOGO
		</Link>
	);
};

export default Logo;