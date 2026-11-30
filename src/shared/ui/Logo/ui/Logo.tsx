import Link from 'next/link';

import { classNames } from '@shared/lib/utils/classNames';
import { Icon } from '@shared/ui/Icon';
import { FlexH } from '@shared/ui/Stack';
import { Text } from '@shared/ui/Typography';

import cls from './Logo.module.scss';
import MicIcon from '@shared/assets/icons/mic.svg';

type LogoProps = {
	className?: string;
	to?: string;
};

const LogoMark = () => (
	<FlexH as={'span'} align={'center'} gap={'8'}>
		<Icon icon={<MicIcon />} size={'20'} />
		<Text as={'span'} size={'m'} weight={'700'} color={'inherit'}>Recorder</Text>
	</FlexH>
);

const Logo = ({ className, to }: LogoProps) => {
	if (!to) {
		return (
			<span className={classNames(cls.logo, {}, [className])}>
				<LogoMark />
			</span>
		);
	}

	return (
		<Link href={to} className={classNames(cls.logo, {}, [className])} aria-label={'Recorder home'}>
			<LogoMark />
		</Link>
	);
};

export default Logo;
