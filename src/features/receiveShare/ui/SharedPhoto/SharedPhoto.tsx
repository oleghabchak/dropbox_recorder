'use client';

import Link from 'next/link';

import { appRoutes } from '@shared/const/routes.const';
import { classNames } from '@shared/lib/utils/classNames';
import { formatSize } from '@shared/lib/utils/formatSize';
import { Button } from '@shared/ui/Button';
import { Image } from '@shared/ui/Image';
import { FlexV } from '@shared/ui/Stack';
import { Heading, Text } from '@shared/ui/Typography';

import { useSharedPhoto } from '../../lib/hooks/useSharedPhoto';
import { SHARE_STATUS_TEXT, ShareStatus } from '../../model/const/shareInbox.const';

import cls from './SharedPhoto.module.scss';

type SharedPhotoProps = {
	className?: string;
};

const SharedPhoto = ({ className }: SharedPhotoProps) => {
	const { status, photo, url } = useSharedPhoto();
	const isReady = status === ShareStatus.READY && photo && url;

	return (
		<FlexV gap={'20'} className={classNames(cls.screen, {}, [className])}>
			<Heading as={'h1'} size={'m'}>Shared photo</Heading>
			{isReady ? (
				<>
					<Image
						src={url}
						alt={'The shared photo'}
						width={0}
						height={0}
						sizes={'100vw'}
						unoptimized
						fluid
						className={cls.photo}
					/>
					<dl className={cls.details}>
						<dt>Name</dt>
						<dd>{photo.name}</dd>
						<dt>Type</dt>
						<dd>{photo.type}</dd>
						<dt>Size</dt>
						<dd>{formatSize(photo.blob.size)}</dd>
					</dl>
					<Text size={'s'} color={'muted'}>
						The photo stays on this phone. It is not uploaded or stored.
					</Text>
				</>
			) : (
				<Text color={'muted'} role={'status'}>{SHARE_STATUS_TEXT[status === ShareStatus.READY ? ShareStatus.EMPTY : status]}</Text>
			)}
			<Button as={Link} href={appRoutes.HOME} variant={'outline'} fluid>Back to recorder</Button>
		</FlexV>
	);
};

export default SharedPhoto;
