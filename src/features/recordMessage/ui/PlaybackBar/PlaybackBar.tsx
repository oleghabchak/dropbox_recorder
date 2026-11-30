import { classNames } from '@shared/lib/utils/classNames';
import { Icon } from '@shared/ui/Icon';
import { FlexH } from '@shared/ui/Stack';
import { Text } from '@shared/ui/Typography';

import { formatDuration } from '../../lib/utils/formatRecording.util';
import { Waveform } from './Waveform';

import cls from './PlaybackBar.module.scss';
import PauseIcon from '@shared/assets/icons/pause.svg';
import PlayIcon from '@shared/assets/icons/play.svg';

const MS_IN_SECOND = 1000;

type PlaybackBarProps = {
	className?: string;
	isPlaying: boolean;
	currentTime: number;
	duration: number;
	levels?: readonly number[];
	onToggle: () => void;
	onSeek: (seconds: number) => void;
};

export const PlaybackBar = (props: PlaybackBarProps) => {
	const { className, isPlaying, currentTime, duration, levels, onToggle, onSeek } = props;
	const ratio = duration > 0 ? Math.min(1, currentTime / duration) : 0;
	const position = formatDuration(currentTime * MS_IN_SECOND);
	// a position counts down to whole seconds, a total rounds to the nearest one (1.98 s reads 0:02)
	const total = formatDuration(Math.round(duration) * MS_IN_SECOND);

	return (
		<FlexH align={'center'} gap={'14'} className={classNames(cls.bar, {}, [className])}>
			<button type={'button'} className={cls.play} aria-label={isPlaying ? 'Pause' : 'Play'} onClick={onToggle}>
				<Icon icon={isPlaying ? <PauseIcon /> : <PlayIcon />} size={'22'} />
			</button>
			<div className={cls.track}>
				{levels
					? <Waveform levels={levels} ratio={ratio} />
					: <span className={cls.line}><span className={cls.fill} style={{ width: `${ratio * 100}%` }} /></span>}
				<input
					type={'range'}
					className={cls.input}
					min={0}
					max={duration}
					step={0.01}
					value={Math.min(currentTime, duration)}
					aria-label={'Playback position'}
					aria-valuetext={`${position} of ${total}`}
					onChange={(event) => onSeek(Number(event.target.value))}
				/>
			</div>
			<Text as={'span'} size={'s'} color={'muted'} align={'right'} className={cls.time}>{`${position} / ${total}`}</Text>
		</FlexH>
	);
};
