import { FlexH, FlexV } from '@shared/ui/Stack';
import { Heading } from '@shared/ui/Typography';

import { examples } from '../../model/data/example.data';

type ExampleItemsProps = {
	className?: string;
};

const ExampleItems = ({ className }: ExampleItemsProps) => (
	<>
		{examples.map(({ title, Component }) => (
			<FlexV key={title} className={className} as={'li'} gap={'8'}>
				<Heading align={'center'}>{title}</Heading>
				<FlexH align={'center'} justify={'center'} gap={'10'}>{Component}</FlexH>
			</FlexV>
		))}
	</>
);

export { ExampleItems };
