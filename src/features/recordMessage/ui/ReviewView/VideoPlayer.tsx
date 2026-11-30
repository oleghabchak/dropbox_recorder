import { useRef } from 'react';

import { classNames } from '@shared/lib/utils/classNames';
import { Icon } from '@shared/ui/Icon';
import { FlexV } from '@shared/ui/Stack';

import { useMediaPlayback } from '../../lib/hooks/useMediaPlayback';
import type { Recording } from '../../model/types/recorder.types';
import { PlaybackBar } from '../PlaybackBar/PlaybackBar';

import cls from './ReviewView.module.scss';
import PlayIcon from '@shared/assets/icons/play.svg';

type VideoPlayerProps = {
	recording: Recording;
};

export const VideoPlayer = ({ recording }: VideoPlayerProps) => {
	const videoRef = useRef<HTMLVideoElement>(null);
	const playback = useMediaPlayback(videoRef, recording.durationMs);

	return (
		<FlexV align={'center'} gap={'16'} className={cls.player}>
			<div className={cls.videoFrame}>
				{/* `#t=0.001` makes iOS paint the first frame before playback starts */}
				<video ref={videoRef} className={cls.video} src={`${recording.url}#t=0.001`} playsInline preload={'metadata'} />
				<button
					type={'button'}
					className={classNames(cls.surface, { [cls.surfacePlaying]: playback.isPlaying })}
					aria-label={playback.isPlaying ? 'Pause video' : 'Play video'}
					onClick={playback.toggle}
				>
					<span className={cls.bigPlay}><Icon icon={<PlayIcon />} size={'32'} /></span>
				</button>
			</div>
			<PlaybackBar
				isPlaying={playback.isPlaying}
				currentTime={playback.currentTime}
				duration={playback.duration}
				onToggle={playback.toggle}
				onSeek={playback.seek}
			/>
		</FlexV>
	);
};
