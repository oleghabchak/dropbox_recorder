import Link from 'next/link';

import { appRoutes } from '@shared/const/routes.const';
import { Button } from '@shared/ui/Button';
import { Container } from '@shared/ui/Container';
import { Flex } from '@shared/ui/Stack';
import { TextBlock } from '@shared/ui/Typography';

const NotFoundPage = () => (
	<Flex as={'section'} grow>
		<Container
			display={'flex'}
			orientation={'vertical'}
			style={{ alignItems: 'center', justifyContent: 'center', gap: '30px' }}
		>
			<TextBlock
				titleTag={'h1'}
				gap={'20'}
				title={'Oops! Page not found.'}
				text={'We couldn’t find the page you’re looking for. It might have been moved or doesn’t exist anymore.'}
				size={{ title: 'l', text: 'm' }}
				align={'center'}
			/>
			<Button as={Link} href={appRoutes.HOME} size={'s'}>Back to homepage</Button>
		</Container>
	</Flex>
);

export default NotFoundPage;
