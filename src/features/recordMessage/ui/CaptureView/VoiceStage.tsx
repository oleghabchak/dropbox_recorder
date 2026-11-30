import { classNames } from '@shared/lib/utils/classNames';
import { Icon } from '@shared/ui/Icon';
import { FlexV } from '@shared/ui/Stack';
import { Text } from '@shared/ui/Typography';

import { formatDuration } from '../../lib/utils/formatRecording.util';
import { KIND_TITLES, RecorderPhase } from '../../model/const/recorder.const';
import { LevelMeter } from '../LevelMeter/LevelMeter';

import cls from './CaptureView.module.scss';
import MicIcon from '@shared/assets/icons/mic.svg';

type VoiceStageProps = {
	phase: RecorderPhase;
	elapsedMs: number;
	maxMs: number;
	analyser: AnalyserNode | null;
};

export const VoiceStage = ({ phase, elapsedMs, maxMs, analyser }: VoiceStageProps) => {
	if (phase === RecorderPhase.RECORDING) {
		return (
			<FlexV align={'center'} gap={'12'} className={cls.voice}>
				<Text size={'custom'} weight={'500'} className={cls.timer} aria-live={'off'}>{formatDuration(elapsedMs)}</Text>
				<Text size={'s'} color={'muted'}>{`of ${formatDuration(maxMs)}`}</Text>
				<div className={cls.meter}>
					<LevelMeter analyser={analyser} />
				</div>
			</FlexV>
		);
	}

	return (
		<FlexV align={'center'} gap={'14'} className={cls.voice}>
			<span className={classNames(cls.hero, { [cls.heroBusy]: phase === RecorderPhase.REQUESTING })}>
				<Icon icon={<MicIcon />} size={'40'} />
			</span>
			<Text size={'l'} weight={'600'} align={'center'}>{KIND_TITLES.voice}</Text>
			<Text size={'s'} color={'muted'} align={'center'}>{`Up to ${formatDuration(maxMs)} · goes straight to Dropbox`}</Text>
		</FlexV>
	);
};
