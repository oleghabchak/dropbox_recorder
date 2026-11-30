import { useState } from 'react';

import { Button } from '@shared/ui/Button';
import { Text } from '@shared/ui/Typography';

import { canShareFile, isShareCancel, toShareFile } from '../../lib/utils/shareRecording.util';
import type { Recording } from '../../model/types/recorder.types';

type ShareButtonProps = {
	recording: Recording;
};

export const ShareButton = ({ recording }: ShareButtonProps) => {
	const [shareError, setShareError] = useState<string | null>(null);
	const file = toShareFile(recording);

	if (!canShareFile(file)) {
		return null;
	}

	const handleShare = () => {
		setShareError(null);
		navigator.share({ files: [file] }).catch((shareFailure: unknown) => {
			if (!isShareCancel(shareFailure)) {
				setShareError(`Share failed (${shareFailure instanceof Error ? shareFailure.name : 'UnknownError'})`);
			}
		});
	};

	return (
		<>
			<Button variant={'white'} onClick={handleShare}>Share</Button>
			{shareError && <Text role={'alert'}>{shareError}</Text>}
		</>
	);
};
