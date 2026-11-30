import { RecordingKind } from '@entities/recording';
import { classNames } from '@shared/lib/utils/classNames';
import { Icon } from '@shared/ui/Icon';
import { FlexH } from '@shared/ui/Stack';
import { Text } from '@shared/ui/Typography';

import { KIND_LABELS } from '../../model/const/recorder.const';
import { KIND_ICONS } from '../../model/data/recorder.data';

import cls from './ModeSwitch.module.scss';

type ModeSwitchProps = {
	className?: string;
	value: RecordingKind;
	disabled?: boolean;
	onChange: (kind: RecordingKind) => void;
};

export const ModeSwitch = ({ className, value, disabled, onChange }: ModeSwitchProps) => (
	<div
		className={classNames(cls.switch, { [cls.disabled]: disabled }, [className])}
		role={'group'}
		aria-label={'Recording type'}
		data-active={value}
	>
		<span className={cls.pill} aria-hidden />
		{Object.values(RecordingKind).map(kind => (
			<FlexH
				key={kind}
				as={'button'}
				type={'button'}
				align={'center'}
				justify={'center'}
				gap={'8'}
				className={cls.option}
				aria-pressed={kind === value}
				disabled={disabled}
				onClick={() => onChange(kind)}
			>
				<Icon icon={KIND_ICONS[kind]} size={'18'} />
				<Text as={'span'} size={'s'} weight={'600'} color={'inherit'}>{KIND_LABELS[kind]}</Text>
			</FlexH>
		))}
	</div>
);
