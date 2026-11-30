'use client';

import { useState } from 'react';

import { RecordingKind } from '@entities/recording';
import { classNames } from '@shared/lib/utils/classNames';
import { FlexV } from '@shared/ui/Stack';

import { useRecorderSession } from '../../lib/hooks/useRecorderSession';
import { useSendRecording } from '../../lib/hooks/useSendRecording';
import { getRecorderView, isUploadStage, toSendVariables } from '../../lib/utils/recorderView.util';
import { RecorderPhase, RecorderView } from '../../model/const/recorder.const';
import { ActivityLog } from '../ActivityLog/ActivityLog';
import { CaptureView } from '../CaptureView/CaptureView';
import { InstallHint } from '../InstallHint/InstallHint';
import { ModeSwitch } from '../ModeSwitch/ModeSwitch';
import { ReviewView } from '../ReviewView/ReviewView';
import { UploadView } from '../UploadView/UploadView';

import cls from './RecordMessage.module.scss';

type RecordMessageProps = {
	className?: string;
};

const RecordMessage = ({ className }: RecordMessageProps) => {
	const [kind, setKind] = useState<RecordingKind>(RecordingKind.VOICE);
	const session = useRecorderSession();
	const upload = useSendRecording();
	const view = getRecorderView(Boolean(session.recording), upload);
	const isLocked = view !== RecorderView.CAPTURE
		|| session.phase === RecorderPhase.RECORDING
		|| session.phase === RecorderPhase.REQUESTING;

	const handleKindChange = (next: RecordingKind) => {
		if (next === kind) {
			return;
		}

		setKind(next);
		session.release();

		if (next === RecordingKind.VIDEO) {
			session.prepareCamera();
		}
	};

	const handleSend = () => {
		const variables = session.recording && toSendVariables(session.recording);

		if (variables) {
			upload.send(variables);
		}
	};

	const handleNew = () => {
		upload.reset();
		session.discard(kind);
	};

	return (
		<FlexV as={'section'} grow gap={'20'} className={classNames(cls.screen, {}, [className])} aria-label={'Recorder'}>
			<InstallHint />
			<ModeSwitch value={kind} disabled={isLocked} onChange={handleKindChange} />
			{view === RecorderView.CAPTURE && <CaptureView kind={kind} session={session} />}
			{view === RecorderView.REVIEW && session.recording && (
				<ReviewView
					key={session.recording.url}
					recording={session.recording}
					onDiscard={handleNew}
					onSend={handleSend}
				/>
			)}
			{isUploadStage(view) && (
				<UploadView
					stage={view}
					progress={upload.progress}
					fileName={upload.fileName}
					errorMessage={upload.error?.message}
					onRetry={handleSend}
					onNew={handleNew}
				/>
			)}
			<ActivityLog />
		</FlexV>
	);
};

export default RecordMessage;
