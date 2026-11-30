import { classNames } from '@shared/lib/utils/classNames';
import { Icon } from '@shared/ui/Icon';
import { Text } from '@shared/ui/Typography';

import { formatPercent } from '../../lib/utils/formatRecording.util';
import { PREPARING_ARC_OFFSET, RecorderView, UPLOAD_PULSE_DELAYS } from '../../model/const/recorder.const';
import type { UploadStage } from '../../model/types/recorder.types';

import cls from './UploadCircle.module.scss';
import AlertIcon from '@shared/assets/icons/alert.svg';
import CheckIcon from '@shared/assets/icons/check.svg';

type UploadCircleProps = {
	className?: string;
	stage: UploadStage;
	progress: number;
};

export const UploadCircle = ({ className, stage, progress }: UploadCircleProps) => {
	const isPlaced = stage === RecorderView.PLACED;
	const isUploading = stage === RecorderView.UPLOADING;
	// no bytes have moved yet: the link is still being requested, so show work, not "0%"
	const isPreparing = isUploading && progress === 0;
	const shown = isPlaced ? 1 : progress;

	return (
		<div
			className={classNames(
				cls.circle,
				{ [cls.placed]: isPlaced, [cls.failed]: stage === RecorderView.FAILED, [cls.preparing]: isPreparing },
				[className],
			)}
			role={'progressbar'}
			aria-label={'Upload progress'}
			aria-valuemin={0}
			aria-valuemax={100}
			aria-valuenow={Math.round(shown * 100)}
		>
			{isUploading && UPLOAD_PULSE_DELAYS.map(delay => (
				<span key={delay} className={cls.pulse} style={{ animationDelay: delay }} />
			))}
			<svg className={cls.ring} viewBox={'0 0 100 100'} aria-hidden>
				<circle className={cls.track} cx={'50'} cy={'50'} r={'48'} pathLength={1} />
				<circle className={cls.arc} cx={'50'} cy={'50'} r={'48'} pathLength={1} style={{ strokeDashoffset: isPreparing ? PREPARING_ARC_OFFSET : 1 - shown }} />
			</svg>
			<span className={cls.core}>
				{isPreparing && <Text as={'span'} size={'s'} color={'muted'}>Preparing</Text>}
				{isUploading && !isPreparing && (
					<Text as={'span'} size={'custom'} weight={'600'} color={'inherit'} className={cls.percent}>{formatPercent(progress)}</Text>
				)}
				{isPlaced && <Icon icon={<CheckIcon />} size={'56'} className={cls.check} />}
				{stage === RecorderView.FAILED && <Icon icon={<AlertIcon />} size={'48'} />}
			</span>
		</div>
	);
};
