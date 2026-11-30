import { ExampleModalButton, ExampleStateModalButton } from '@features/exampleModal';
import { BugButton } from '@shared/ui/BugButton';
import { FlexH } from '@shared/ui/Stack';

type ExampleButtonsProps = {
	className?: string;
};

const ExampleButtons = ({ className }: ExampleButtonsProps) => (
	<FlexH className={className} align={'center'} justify={'center'} gap={'10'} wrap>
		<ExampleModalButton />
		<ExampleStateModalButton />
		<BugButton />
	</FlexH>
);

export { ExampleButtons };