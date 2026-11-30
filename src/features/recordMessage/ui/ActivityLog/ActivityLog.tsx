import { useEffect, useState } from 'react';

import { classNames } from '@shared/lib/utils/classNames';
import { Icon } from '@shared/ui/Icon';
import { FlexH, FlexV } from '@shared/ui/Stack';
import { Text } from '@shared/ui/Typography';

import { formatLogText } from '../../lib/utils/formatLogText.util';
import { COPIED_FEEDBACK_MS, LOG_PREVIEW_COUNT } from '../../model/const/activityLog.const';
import { selectLogEntries } from '../../model/selectors/activityLog.selectors';
import { useActivityLogStore } from '../../model/store/activityLog.store';
import { LogRow } from './LogRow';

import cls from './ActivityLog.module.scss';
import CheckIcon from '@shared/assets/icons/check.svg';
import ChevronIcon from '@shared/assets/icons/chevron-down.svg';
import CopyIcon from '@shared/assets/icons/copy.svg';

type ActivityLogProps = {
	className?: string;
};

export const ActivityLog = ({ className }: ActivityLogProps) => {
	const entries = useActivityLogStore(selectLogEntries);
	const [isExpanded, setIsExpanded] = useState(false);
	const [isCopied, setIsCopied] = useState(false);

	useEffect(() => {
		if (!isCopied) {
			return undefined;
		}

		const timeoutId = window.setTimeout(() => setIsCopied(false), COPIED_FEEDBACK_MS);

		return () => window.clearTimeout(timeoutId);
	}, [isCopied]);

	if (!entries.length) {
		return null;
	}

	const visible = isExpanded ? entries : entries.slice(-LOG_PREVIEW_COUNT);

	const handleCopy = () => {
		navigator.clipboard?.writeText(formatLogText(entries))
			.then(() => setIsCopied(true))
			.catch(() => null);
	};

	return (
		<section className={classNames(cls.log, {}, [className])} aria-label={'Activity log'}>
			<FlexH align={'center'} justify={'between'} className={cls.head}>
				<Text as={'h2'} size={'s'} weight={'600'} color={'muted'}>Activity</Text>
				<FlexH align={'center'} gap={'4'}>
					{entries.length > LOG_PREVIEW_COUNT && (
						<FlexH
							as={'button'}
							type={'button'}
							align={'center'}
							gap={'4'}
							className={cls.toggle}
							aria-expanded={isExpanded}
							onClick={() => setIsExpanded(expanded => !expanded)}
						>
							<Text as={'span'} size={'s'} color={'inherit'}>{isExpanded ? 'Show less' : `All ${entries.length}`}</Text>
							<Icon icon={<ChevronIcon />} size={'16'} className={classNames(cls.chevron, { [cls.chevronUp]: isExpanded })} />
						</FlexH>
					)}
					<button type={'button'} className={cls.tool} aria-label={isCopied ? 'Log copied' : 'Copy log'} onClick={handleCopy}>
						<Icon icon={isCopied ? <CheckIcon /> : <CopyIcon />} size={'16'} />
					</button>
				</FlexH>
			</FlexH>
			<FlexV as={'ol'} gap={'4'} className={cls.list} aria-live={'polite'}>
				{visible.map(entry => <LogRow key={entry.id} entry={entry} />)}
			</FlexV>
		</section>
	);
};
