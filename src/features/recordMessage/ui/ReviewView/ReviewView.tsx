import { RecordingKind } from '@entities/recording';
import { Button } from '@shared/ui/Button';
import { Icon } from '@shared/ui/Icon';
import { FlexH, FlexV } from '@shared/ui/Stack';
import { Text } from '@shared/ui/Typography';

import type { Recording } from '../../model/types/recorder.types';
import { RecordingDetails } from './RecordingDetails';
import { ShareButton } from './ShareButton';
import { VideoPlayer } from './VideoPlayer';
import { VoicePlayer } from './VoicePlayer';

import cls from './ReviewView.module.scss';
import SendIcon from '@shared/assets/icons/send.svg';
import TrashIcon from '@shared/assets/icons/trash.svg';

type ReviewViewProps = {
	recording: Recording;
	onDiscard: () => void;
	onSend: () => void;
};

export const ReviewView = ({ recording, onDiscard, onSend }: ReviewViewProps) => (
	<FlexV grow align={'center'} gap={'24'} className={cls.view}>
		<FlexV grow align={'center'} justify={'center'} gap={'20'} className={cls.stage}>
			{recording.kind === RecordingKind.VIDEO
				? <VideoPlayer recording={recording} />
				: <VoicePlayer recording={recording} />}
			<RecordingDetails recording={recording} />
			{!recording.extension && (
				<Text size={'s'} align={'center'} role={'alert'}>{`This browser recorded ${recording.mimeType}, which cannot be sent.`}</Text>
			)}
		</FlexV>
		<FlexH align={'center'} justify={'center'} gap={'12'} className={cls.dock}>
			<Button variant={'outline'} className={cls.action} onClick={onDiscard}>
				<Icon icon={<TrashIcon />} size={'18'} />
				Discard
			</Button>
			<Button variant={'white'} className={cls.primary} disabled={!recording.extension} onClick={onSend}>
				<Icon icon={<SendIcon />} size={'18'} />
				Send
			</Button>
			<ShareButton recording={recording} className={cls.iconAction} />
		</FlexH>
	</FlexV>
);
