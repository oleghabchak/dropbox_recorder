import type { JSX } from 'react';

import { RecordingKind } from '@entities/recording';

import { LogLevel } from '../const/activityLog.const';

import AlertIcon from '@shared/assets/icons/alert.svg';
import CheckIcon from '@shared/assets/icons/check.svg';
import DotIcon from '@shared/assets/icons/dot.svg';
import MicIcon from '@shared/assets/icons/mic.svg';
import VideoIcon from '@shared/assets/icons/video.svg';

export const KIND_ICONS: Record<RecordingKind, JSX.Element> = {
	[RecordingKind.VOICE]: <MicIcon />,
	[RecordingKind.VIDEO]: <VideoIcon />,
};

export const LOG_MARKERS: Record<LogLevel, JSX.Element> = {
	[LogLevel.INFO]: <DotIcon />,
	[LogLevel.SUCCESS]: <CheckIcon />,
	[LogLevel.ERROR]: <AlertIcon />,
};
