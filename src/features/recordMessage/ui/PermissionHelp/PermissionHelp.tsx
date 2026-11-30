import { classNames } from '@shared/lib/utils/classNames';
import { Button } from '@shared/ui/Button';
import { Icon } from '@shared/ui/Icon';
import { FlexH, FlexV } from '@shared/ui/Stack';
import { Text } from '@shared/ui/Typography';

import { PERMISSION_HELP } from '../../model/data/permissionHelp.data';
import type { PermissionHelpKey } from '../../model/types/recorder.types';

import cls from './PermissionHelp.module.scss';
import AlertIcon from '@shared/assets/icons/alert.svg';

type PermissionHelpProps = {
	className?: string;
	helpKey: PermissionHelpKey;
	errorName: string;
	onRetry: () => void;
};

export const PermissionHelp = ({ className, helpKey, errorName, onRetry }: PermissionHelpProps) => {
	const { title, steps } = PERMISSION_HELP[helpKey];

	return (
		<FlexV gap={'20'} className={classNames(cls.card, {}, [className])} role={'alert'}>
			<FlexH align={'start'} gap={'12'}>
				<span className={cls.icon}><Icon icon={<AlertIcon />} size={'24'} /></span>
				<FlexV gap={'4'}>
					<Text weight={'600'}>{title}</Text>
					<Text size={'s'} color={'muted'}>{`The browser blocked access (${errorName}).`}</Text>
				</FlexV>
			</FlexH>
			<FlexV as={'ol'} gap={'12'}>
				{steps.map((step, index) => (
					<FlexH as={'li'} key={step} align={'start'} gap={'12'}>
						<span className={cls.number}>
							<Text as={'span'} size={'s'} weight={'700'} color={'inherit'}>{index + 1}</Text>
						</span>
						<Text size={'s'}>{step}</Text>
					</FlexH>
				))}
			</FlexV>
			<Button variant={'white'} fluid className={cls.retry} onClick={onRetry}>Try again</Button>
		</FlexV>
	);
};
