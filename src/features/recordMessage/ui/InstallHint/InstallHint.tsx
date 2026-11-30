import { useState, useSyncExternalStore } from 'react';

import { classNames } from '@shared/lib/utils/classNames';
import { Icon } from '@shared/ui/Icon';
import { FlexH } from '@shared/ui/Stack';
import { Text } from '@shared/ui/Typography';

import {
	dismissInstallHint,
	getInstallHintKey,
	getServerInstallHintKey,
	subscribeToStorage,
} from '../../lib/utils/installHint.util';
import { INSTALL_HINTS } from '../../model/const/recorder.const';

import cls from './InstallHint.module.scss';
import CrossIcon from '@shared/assets/icons/cross.svg';
import PlusSquareIcon from '@shared/assets/icons/plus-square.svg';

type InstallHintProps = {
	className?: string;
};

// read through useSyncExternalStore: the server renders nothing, so hydration never disagrees
export const InstallHint = ({ className }: InstallHintProps) => {
	const hintKey = useSyncExternalStore(subscribeToStorage, getInstallHintKey, getServerInstallHintKey);
	const [isDismissed, setIsDismissed] = useState(false);

	if (!hintKey || isDismissed) {
		return null;
	}

	const handleDismiss = () => {
		dismissInstallHint();
		setIsDismissed(true);
	};

	return (
		<FlexH align={'center'} gap={'12'} className={classNames(cls.hint, {}, [className])} role={'note'}>
			<span className={cls.icon}><Icon icon={<PlusSquareIcon />} size={'20'} /></span>
			<Text size={'s'} className={cls.text}>{INSTALL_HINTS[hintKey]}</Text>
			<button type={'button'} className={cls.close} aria-label={'Dismiss'} onClick={handleDismiss}>
				<Icon icon={<CrossIcon />} size={'18'} />
			</button>
		</FlexH>
	);
};
