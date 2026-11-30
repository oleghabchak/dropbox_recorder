import { Button } from '@shared/ui/Button';
import { Icon } from '@shared/ui/Icon';

import { canShareFile, isShareCancel, toShareFile } from '../../lib/utils/shareRecording.util';
import { activityLog } from '../../model/api/activityLog.api';
import { LogLevel } from '../../model/const/activityLog.const';
import type { Recording } from '../../model/types/recorder.types';

import ShareIcon from '@shared/assets/icons/share.svg';

type ShareButtonProps = {
	className?: string;
	recording: Recording;
};

export const ShareButton = ({ className, recording }: ShareButtonProps) => {
	const file = toShareFile(recording);

	if (!canShareFile(file)) {
		return null;
	}

	const handleShare = () => {
		navigator.share({ files: [file] })
			.then(() => activityLog.add(LogLevel.SUCCESS, 'Shared', file.name))
			.catch((shareFailure: unknown) => {
				if (!isShareCancel(shareFailure)) {
					activityLog.add(LogLevel.ERROR, 'Share failed', shareFailure instanceof Error ? shareFailure.name : 'UnknownError');
				}
			});
	};

	return (
		<Button variant={'outline'} className={className} aria-label={'Share recording'} onClick={handleShare}>
			<Icon icon={<ShareIcon />} size={'20'} />
		</Button>
	);
};
