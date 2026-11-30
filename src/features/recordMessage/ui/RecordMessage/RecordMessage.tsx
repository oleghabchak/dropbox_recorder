'use client';

import { useState } from 'react';

import { RecordingKind } from '@entities/recording';
import { Button } from '@shared/ui/Button';
import { FlexH, FlexV } from '@shared/ui/Stack';
import { Text } from '@shared/ui/Typography';

import { useMediaRecorder } from '../../lib/hooks/useMediaRecorder';
import { formatDuration } from '../../lib/utils/formatRecording.util';
import { KIND_LABELS, MAX_DURATION_MS, RecorderPhase } from '../../model/const/recorder.const';
import { LivePreview } from './LivePreview';
import { RecordingResult } from './RecordingResult';

type RecordMessageProps = {
	className?: string;
};

const RecordMessage = ({ className }: RecordMessageProps) => {
	const [kind, setKind] = useState<RecordingKind>(RecordingKind.VOICE);
	const { phase, stream, recording, elapsedMs, error, start, stop, clear } = useMediaRecorder();
	const isRecording = phase === RecorderPhase.RECORDING;

	const handleKindChange = (nextKind: RecordingKind) => {
		setKind(nextKind);
		clear();
	};

	return (
		<FlexV className={className} as={'section'} gap={'16'}>
			<FlexH gap={'8'} role={'group'} aria-label={'Recording type'}>
				{Object.values(RecordingKind).map(option => (
					<Button
						key={option}
						variant={option === kind ? 'black' : 'white'}
						aria-pressed={option === kind}
						disabled={phase !== RecorderPhase.IDLE}
						onClick={() => handleKindChange(option)}
					>
						{KIND_LABELS[option]}
					</Button>
				))}
			</FlexH>
			<FlexH gap={'12'} align={'center'}>
				<Button onClick={isRecording ? stop : () => start(kind)} disabled={phase === RecorderPhase.REQUESTING}>
					{isRecording ? 'Stop' : 'Record'}
				</Button>
				{isRecording && <Text>{`${formatDuration(elapsedMs)} / ${formatDuration(MAX_DURATION_MS[kind])}`}</Text>}
			</FlexH>
			{stream && kind === RecordingKind.VIDEO && <LivePreview stream={stream} />}
			{error && <Text role={'alert'}>{error}</Text>}
			{/* keyed by the recording, so a new take starts with a fresh send state */}
			{recording && <RecordingResult key={recording.url} recording={recording} />}
		</FlexV>
	);
};

export default RecordMessage;
