'use client';

import { useMedia } from '@shared/lib/hooks/useMedia';
import { Container } from '@shared/ui/Container';
import { Flex } from '@shared/ui/Stack';
import { Heading, Text } from '@shared/ui/Typography';
import { ExampleBar } from '@widgets/exampleBar';

import cls from './SectionIntro.module.scss';

type SectionIntroProps = {
	className?: string;
};

const SectionIntro = ({ className }: SectionIntroProps) => {
	const { isMobile } = useMedia();

	return (
		<Flex className={className} as={'section'} grow>
			<Container className={cls.home__container} display={'flex'} orientation={'vertical'}>
				<Heading as={'h1'} align={'center'}>UI kit examples</Heading>
				<ExampleBar />
				{isMobile && <Text align={'center'}>Mobile content</Text>}
			</Container>
		</Flex>
	);
};

export { SectionIntro };
