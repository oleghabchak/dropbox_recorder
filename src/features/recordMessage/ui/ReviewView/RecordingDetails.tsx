import { Fragment } from 'react';

import { Icon } from '@shared/ui/Icon';
import { FlexH } from '@shared/ui/Stack';
import { Text } from '@shared/ui/Typography';

import { getRecordingDetails } from '../../lib/utils/recorderView.util';
import type { Recording } from '../../model/types/recorder.types';

import cls from './ReviewView.module.scss';
import ChevronIcon from '@shared/assets/icons/chevron-down.svg';

type RecordingDetailsProps = {
	recording: Recording;
};

export const RecordingDetails = ({ recording }: RecordingDetailsProps) => (
	<details className={cls.details}>
		<FlexH as={'summary'} align={'center'} justify={'center'} gap={'6'} className={cls.summary}>
			<Text as={'span'} size={'s'} color={'muted'}>Technical details</Text>
			<Icon icon={<ChevronIcon />} size={'16'} className={cls.chevron} />
		</FlexH>
		<dl className={cls.list}>
			{getRecordingDetails(recording).map(({ label, value }) => (
				<Fragment key={label}>
					<dt><Text as={'span'} size={'s'} color={'muted'}>{label}</Text></dt>
					<dd className={cls.value}><Text as={'span'} size={'s'}>{value}</Text></dd>
				</Fragment>
			))}
		</dl>
	</details>
);
