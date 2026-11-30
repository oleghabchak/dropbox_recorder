import { Icon } from '@shared/ui/Icon';
import { FlexH } from '@shared/ui/Stack';

import ExampleIcon from '@shared/assets/icons/user.svg';

type ExampleIconsProps = {
	className?: string;
};

const ExampleIcons = ({ className }: ExampleIconsProps) => (
	<FlexH className={className} align={'center'} justify={'center'} gap={'10'}>
		<Icon icon={<ExampleIcon />} size={'20'} />
		<Icon icon={<ExampleIcon />} size={'30'} />
		<Icon icon={<ExampleIcon />} size={'40'} style={{ color: 'tomato' }} />
	</FlexH>
);

export { ExampleIcons };
