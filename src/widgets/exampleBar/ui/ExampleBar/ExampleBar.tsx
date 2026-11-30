import { FlexV } from '@shared/ui/Stack';

import { ExampleItems } from '../ExampleItems/ExampleItems';

type ExampleBarProps = {
	className?: string;
};

const ExampleBar = ({ className }: ExampleBarProps) => (
	<FlexV className={className} as={'ul'} gap={'30'}>
		<ExampleItems />
	</FlexV>
);

export default ExampleBar;
