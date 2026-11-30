import { useRef } from 'react';

import { classNames } from '@shared/lib/utils/classNames';
import { Icon } from '@shared/ui/Icon';
import { FlexV } from '@shared/ui/Stack';

import { useMediaPlayback } from '../../lib/hooks/useMediaPlayback';
import type { Recording } from '../../model/types/recorder.types';
import { PlaybackBar } from '../PlaybackBar/PlaybackBar';

import cls from './ReviewView.module.scss';
import MicIcon from '@shared/assets/icons/mic.svg';

type VoicePlayerProps = {
	recording: Recording;
};

export const VoicePlayer = ({ recording }: VoicePlayerProps) => {
	const audioRef = useRef<HTMLAudioElement>(null);
	const playback = useMediaPlayback(audioRef, recording.durationMs);

	return (
		<FlexV align={'center'} gap={'28'} className={cls.player}>
			<span className={classNames(cls.badge, { [cls.badgePlaying]: playback.isPlaying })}>
				<Icon icon={<MicIcon />} size={'36'} />
			</span>
			<audio ref={audioRef} src={recording.url} preload={'metadata'} />
			<PlaybackBar
				isPlaying={playback.isPlaying}
				currentTime={playback.currentTime}
				duration={playback.duration}
				levels={recording.levels}
				onToggle={playback.toggle}
				onSeek={playback.seek}
			/>
		</FlexV>
	);
};
