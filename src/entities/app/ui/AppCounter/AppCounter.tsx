import { Button } from '@shared/ui/Button';
import { FlexH } from '@shared/ui/Stack';
import { Text } from '@shared/ui/Typography';

import { selectCount, selectDecrease, selectIncrease } from '../../model/selectors/app.selectors';
import { useAppStore } from '../../model/store/app.store';

type AppCounterProps = {
	className?: string;
};

const AppCounter = ({ className }: AppCounterProps) => {
	const count = useAppStore(selectCount);
	const decrease = useAppStore(selectDecrease);
	const increase = useAppStore(selectIncrease);

	return (
		<FlexH className={className} align={'center'} justify={'center'} gap={'14'}>
			<Button onClick={decrease} size={'s'}>Decrease</Button>
			<Text>{count || '0'}</Text>
			<Button onClick={increase} size={'s'}>Increase</Button>
		</FlexH>
	);
};

export default AppCounter;
