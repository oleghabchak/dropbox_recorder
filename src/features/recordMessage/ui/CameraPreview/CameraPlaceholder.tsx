import { classNames } from '@shared/lib/utils/classNames';
import { Button } from '@shared/ui/Button';
import { Icon } from '@shared/ui/Icon';
import { FlexV } from '@shared/ui/Stack';
import { Text } from '@shared/ui/Typography';

import cls from './CameraPreview.module.scss';
import VideoIcon from '@shared/assets/icons/video.svg';

type CameraPlaceholderProps = {
	className?: string;
	isRequesting: boolean;
	onTurnOn: () => void;
};

export const CameraPlaceholder = ({ className, isRequesting, onTurnOn }: CameraPlaceholderProps) => (
	<FlexV align={'center'} justify={'center'} gap={'16'} className={classNames(cls.frame, {}, [className])}>
		<span className={classNames(cls.glyph, { [cls.glyphBusy]: isRequesting })}>
			<Icon icon={<VideoIcon />} size={'36'} />
		</span>
		{isRequesting
			? <Text size={'s'} color={'muted'}>Waiting for the camera…</Text>
			: <Button variant={'white'} className={cls.turnOn} onClick={onTurnOn}>Turn on camera</Button>}
	</FlexV>
);
