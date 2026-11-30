import { appRoutes } from '@shared/const/routes.const';
import { classNames } from '@shared/lib/utils/classNames';
import { Container } from '@shared/ui/Container';
import { Logo } from '@shared/ui/Logo';
import { Text } from '@shared/ui/Typography';

import cls from './Header.module.scss';

type HeaderProps = {
	className?: string;
};

const Header = ({ className }: HeaderProps) => (
	<header className={classNames(cls.header, {}, [className])}>
		<Container className={cls.header__container} display={'flex'}>
			<Logo to={appRoutes.HOME} />
			<Text as={'span'} size={'s'} weight={'600'} color={'muted'} className={cls.tag}>POC</Text>
		</Container>
	</header>
);

export default Header;
