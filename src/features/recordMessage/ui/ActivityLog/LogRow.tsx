import { classNames } from '@shared/lib/utils/classNames';
import { Icon } from '@shared/ui/Icon';
import { FlexH } from '@shared/ui/Stack';
import { Text } from '@shared/ui/Typography';

import { formatClock } from '../../lib/utils/formatRecording.util';
import { LOG_LEVEL_LABELS, LogLevel } from '../../model/const/activityLog.const';
import { LOG_MARKERS } from '../../model/data/recorder.data';
import type { LogEntry } from '../../model/types/recorder.types';

import cls from './ActivityLog.module.scss';

type LogRowProps = {
	entry: LogEntry;
};

export const LogRow = ({ entry }: LogRowProps) => (
	<li
		className={classNames(cls.row, {
			[cls.success]: entry.level === LogLevel.SUCCESS,
			[cls.error]: entry.level === LogLevel.ERROR,
		})}
	>
		<Text as={'span'} size={'s'} color={'inherit'} className={cls.time}>{formatClock(entry.at)}</Text>
		<Icon icon={LOG_MARKERS[entry.level]} size={'16'} className={cls.marker} />
		<FlexH as={'span'} wrap className={cls.body}>
			<span className={cls.srOnly}>{`${LOG_LEVEL_LABELS[entry.level]}: `}</span>
			<Text as={'span'} size={'s'} weight={'500'} color={'inherit'}>{entry.message}</Text>
			{entry.detail && <Text as={'span'} size={'s'} color={'inherit'} className={cls.detail}>{entry.detail}</Text>}
		</FlexH>
	</li>
);
