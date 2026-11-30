import { RecordingKind } from '@entities/recording';
import { Button } from '@shared/ui/Button';
import { FlexH, FlexV } from '@shared/ui/Stack';
import { Text } from '@shared/ui/Typography';

import { useSendRecording } from '../../lib/hooks/useSendRecording';
import { formatDuration, formatSize } from '../../lib/utils/formatRecording.util';
import type { Recording } from '../../model/types/recorder.types';
import { ShareButton } from './ShareButton';

import cls from './RecordMessage.module.scss';

type RecordingResultProps = {
	recording: Recording;
};

export const RecordingResult = ({ recording }: RecordingResultProps) => {
	const { kind, blob, url, mimeType, extension, durationMs, platform, displayMode } = recording;
	const { send, fileName, error, isPending, isSuccess } = useSendRecording();
	const details = [mimeType || 'unknown type', formatSize(blob.size), formatDuration(durationMs), displayMode];

	const handleSend = () => {
		if (extension) {
			send({ blob, kind, extension, platform, displayMode });
		}
	};

	return (
		<FlexV gap={'12'}>
			{kind === RecordingKind.VIDEO
				? <video className={cls.video} src={url} controls playsInline />
				: <audio className={cls.audio} src={url} controls />}
			<Text size={'s'}>{details.join(' · ')}</Text>
			{!extension && <Text role={'alert'}>{`Unsupported format: ${mimeType}`}</Text>}
			<FlexH gap={'8'} align={'center'} wrap>
				<Button onClick={handleSend} disabled={!extension || isPending || isSuccess}>
					{isPending ? 'Sending…' : 'Send'}
				</Button>
				<ShareButton recording={recording} />
			</FlexH>
			{isSuccess && <Text role={'status'}>{`Sent: ${fileName}`}</Text>}
			{error && <Text role={'alert'}>{`Send failed: ${error.message}. Tap Send to try again.`}</Text>}
		</FlexV>
	);
};
