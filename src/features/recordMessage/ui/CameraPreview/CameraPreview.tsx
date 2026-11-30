import { useCallback } from 'react';

import { classNames } from '@shared/lib/utils/classNames';
import { Icon } from '@shared/ui/Icon';
import { FlexH } from '@shared/ui/Stack';
import { Text } from '@shared/ui/Typography';

import { formatDuration } from '../../lib/utils/formatRecording.util';
import { LevelMeter } from '../LevelMeter/LevelMeter';

import cls from './CameraPreview.module.scss';
import FlipIcon from '@shared/assets/icons/flip.svg';

type CameraPreviewProps = {
	className?: string;
	stream: MediaStream;
	isMirrored: boolean;
	isRecording: boolean;
	elapsedMs: number;
	maxMs: number;
	analyser: AnalyserNode | null;
	canFlip: boolean;
	onFlip: () => void;
};

export const CameraPreview = (props: CameraPreviewProps) => {
	const { className, stream, isMirrored, isRecording, elapsedMs, maxMs, analyser, canFlip, onFlip } = props;
	const attachStream = useCallback((node: HTMLVideoElement | null) => {
		if (node) {
			node.srcObject = stream;
		}
	}, [stream]);

	return (
		<div className={classNames(cls.frame, {}, [className])}>
			{/* `muted` + `playsInline`: iOS autoplays only muted media, and only inline when asked to */}
			<video
				ref={attachStream}
				className={classNames(cls.video, { [cls.mirrored]: isMirrored })}
				autoPlay
				muted
				playsInline
			/>
			{isRecording && (
				<FlexH align={'center'} justify={'between'} className={cls.top}>
					<FlexH as={'span'} align={'center'} gap={'8'}>
						<span className={cls.dot} />
						<Text as={'span'} size={'s'} weight={'700'} color={'white'}>REC</Text>
					</FlexH>
					<Text as={'span'} size={'s'} weight={'600'} color={'white'} className={cls.time}>
						{`${formatDuration(elapsedMs)} / ${formatDuration(maxMs)}`}
					</Text>
				</FlexH>
			)}
			{isRecording && (
				<div className={cls.meterSlot}>
					<LevelMeter analyser={analyser} isCompact />
				</div>
			)}
			{canFlip && !isRecording && (
				<button type={'button'} className={cls.flip} aria-label={'Switch camera'} onClick={onFlip}>
					<Icon icon={<FlipIcon />} size={'22'} />
				</button>
			)}
		</div>
	);
};
