import { envConfig } from '@shared/config/env/env.config';
import { Button } from '@shared/ui/Button';
import { Icon } from '@shared/ui/Icon';
import { FlexH, FlexV } from '@shared/ui/Stack';
import { Text } from '@shared/ui/Typography';

import { getUploadDetail } from '../../lib/utils/recorderView.util';
import { RecorderView, UPLOAD_TITLES } from '../../model/const/recorder.const';
import type { UploadStage } from '../../model/types/recorder.types';
import { UploadCircle } from '../UploadCircle/UploadCircle';

import cls from './UploadView.module.scss';
import ExternalIcon from '@shared/assets/icons/external.svg';
import TrashIcon from '@shared/assets/icons/trash.svg';

type UploadViewProps = {
	stage: UploadStage;
	progress: number;
	fileName?: string;
	errorMessage?: string;
	onRetry: () => void;
	onNew: () => void;
};

export const UploadView = ({ stage, progress, fileName, errorMessage, onRetry, onNew }: UploadViewProps) => (
	<FlexV grow align={'center'} gap={'24'} className={cls.view}>
		<FlexV grow align={'center'} justify={'center'} gap={'28'} className={cls.stage}>
			<UploadCircle stage={stage} progress={progress} />
			<FlexV align={'center'} gap={'6'} className={cls.caption} aria-live={'polite'}>
				<Text size={'l'} weight={'600'} align={'center'}>{UPLOAD_TITLES[stage]}</Text>
				<Text size={'s'} color={'muted'} align={'center'} className={cls.detail}>
					{getUploadDetail(stage, fileName, errorMessage)}
				</Text>
			</FlexV>
		</FlexV>
		{stage === RecorderView.PLACED && (
			<FlexH align={'center'} justify={'center'} gap={'12'} wrap className={cls.dock}>
				{envConfig.DROPBOX_FOLDER_URL && (
					<Button
						as={'a'}
						href={envConfig.DROPBOX_FOLDER_URL}
						target={'_blank'}
						rel={'noopener noreferrer'}
						variant={'outline'}
						className={cls.action}
					>
						Open folder
						<Icon icon={<ExternalIcon />} size={'18'} />
					</Button>
				)}
				<Button variant={'white'} className={cls.action} onClick={onNew}>Record another</Button>
			</FlexH>
		)}
		{stage === RecorderView.FAILED && (
			<FlexH align={'center'} justify={'center'} gap={'12'} className={cls.dock}>
				<Button variant={'outline'} className={cls.action} onClick={onNew}>
					<Icon icon={<TrashIcon />} size={'18'} />
					Discard
				</Button>
				<Button variant={'white'} className={cls.action} onClick={onRetry}>Try again</Button>
			</FlexH>
		)}
	</FlexV>
);
