import { Button } from '@shared/ui/Button';
import { Container } from '@shared/ui/Container';
import { FlexV } from '@shared/ui/Stack';
import { Heading } from '@shared/ui/Typography';

import cls from './AppFallback.module.scss';

const AppFallback = () => {
	const onReload = () => location.reload();

	return (
		<FlexV as={'section'} grow>
			<Container className={cls.error__container} display={'flex'} orientation={'vertical'}>
				<Heading as={'h1'} align={'center'}>An error has occurred!</Heading>
				<Button onClick={onReload} size={'m'}>Refresh the page</Button>
			</Container>
		</FlexV>
	);
};

export default AppFallback;
