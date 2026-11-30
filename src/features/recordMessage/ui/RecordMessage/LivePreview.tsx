import { useCallback } from 'react';

import { classNames } from '@shared/lib/utils/classNames';

import cls from './RecordMessage.module.scss';

type LivePreviewProps = {
	stream: MediaStream;
};

export const LivePreview = ({ stream }: LivePreviewProps) => {
	const attachStream = useCallback((node: HTMLVideoElement | null) => {
		if (node) {
			node.srcObject = stream;
		}
	}, [stream]);

	// `muted` + `playsInline`: iOS autoplays only muted media, and only inline when asked to
	return <video ref={attachStream} className={classNames(cls.video, {}, [cls.mirrored])} autoPlay muted playsInline />;
};
