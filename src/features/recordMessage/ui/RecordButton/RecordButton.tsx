import { classNames } from '@shared/lib/utils/classNames';

import cls from './RecordButton.module.scss';

type RecordButtonProps = {
	className?: string;
	isRecording: boolean;
	isBusy: boolean;
	progress: number;
	disabled?: boolean;
	onClick: () => void;
};

export const RecordButton = ({ className, isRecording, isBusy, progress, disabled, onClick }: RecordButtonProps) => (
	<button
		type={'button'}
		className={classNames(cls.button, { [cls.recording]: isRecording, [cls.busy]: isBusy }, [className])}
		aria-label={isRecording ? 'Stop recording' : 'Start recording'}
		disabled={disabled}
		onClick={onClick}
	>
		<svg className={cls.ring} viewBox={'0 0 100 100'} aria-hidden>
			<circle className={cls.track} cx={'50'} cy={'50'} r={'47'} pathLength={1} />
			<circle className={cls.arc} cx={'50'} cy={'50'} r={'47'} pathLength={1} style={{ strokeDashoffset: 1 - progress }} />
		</svg>
		<span className={cls.core} />
	</button>
);
