import { RecordingKind } from '@entities/recording';
import { FlexV } from '@shared/ui/Stack';
import { Text } from '@shared/ui/Typography';

import type { RecorderSession } from '../../lib/hooks/useRecorderSession';
import { getCaptureCaption } from '../../lib/utils/recorderView.util';
import { FacingMode, MAX_DURATION_MS, RecorderPhase } from '../../model/const/recorder.const';
import { CameraPlaceholder } from '../CameraPreview/CameraPlaceholder';
import { CameraPreview } from '../CameraPreview/CameraPreview';
import { PermissionHelp } from '../PermissionHelp/PermissionHelp';
import { RecordButton } from '../RecordButton/RecordButton';
import { VoiceStage } from './VoiceStage';

import cls from './CaptureView.module.scss';

type CaptureViewProps = {
	kind: RecordingKind;
	session: RecorderSession;
};

export const CaptureView = ({ kind, session }: CaptureViewProps) => {
	const { phase, stream, analyser, elapsedMs, error, facingMode, canFlip } = session;
	const isVideo = kind === RecordingKind.VIDEO;
	const isRecording = phase === RecorderPhase.RECORDING;
	const isRequesting = phase === RecorderPhase.REQUESTING;
	const needsCamera = isVideo && !stream;
	const maxMs = MAX_DURATION_MS[kind];

	const handleRecord = () => (isRecording ? session.stop() : session.start(kind));
	const handleRetry = () => (isVideo ? session.prepareCamera() : session.clearError());

	if (error?.isPermission) {
		return (
			<FlexV grow justify={'center'} className={cls.view}>
				<PermissionHelp helpKey={error.helpKey} errorName={error.name} onRetry={handleRetry} />
			</FlexV>
		);
	}

	return (
		<FlexV grow align={'center'} gap={'28'} className={cls.view}>
			<FlexV grow align={'center'} justify={'center'} className={cls.stage}>
				{isVideo && stream && (
					<CameraPreview
						stream={stream}
						isMirrored={facingMode === FacingMode.USER}
						isRecording={isRecording}
						elapsedMs={elapsedMs}
						maxMs={maxMs}
						analyser={analyser}
						canFlip={canFlip}
						onFlip={session.flipCamera}
					/>
				)}
				{needsCamera && <CameraPlaceholder isRequesting={isRequesting} onTurnOn={session.prepareCamera} />}
				{!isVideo && <VoiceStage phase={phase} elapsedMs={elapsedMs} maxMs={maxMs} analyser={analyser} />}
			</FlexV>
			<FlexV align={'center'} gap={'24'}>
				<RecordButton
					isRecording={isRecording}
					isBusy={isRequesting}
					progress={elapsedMs / maxMs}
					disabled={needsCamera || isRequesting}
					onClick={handleRecord}
				/>
				<Text size={'s'} color={'muted'} aria-live={'polite'}>{getCaptureCaption(phase, needsCamera)}</Text>
			</FlexV>
			{error && <Text size={'s'} align={'center'} role={'alert'}>{`${error.message} (${error.name})`}</Text>}
		</FlexV>
	);
};
