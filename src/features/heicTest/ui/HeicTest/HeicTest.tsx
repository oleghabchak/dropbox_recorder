'use client';

import type { ChangeEvent } from 'react';

import type { PhotoVariant } from '@entities/recording';
import { classNames } from '@shared/lib/utils/classNames';
import { formatSize } from '@shared/lib/utils/formatSize';
import { Button } from '@shared/ui/Button';
import { FlexH, FlexV } from '@shared/ui/Stack';
import { Heading, Text } from '@shared/ui/Typography';

import { useHeicTest } from '../../lib/hooks/useHeicTest';
import { PICKERS } from '../../model/const/heicTest.const';

import cls from './HeicTest.module.scss';

type HeicTestProps = {
	className?: string;
};

const HeicTest = ({ className }: HeicTestProps) => {
	const { rows, isUploading, addFiles, uploadAll, clear } = useHeicTest();

	const handlePick = (variant: PhotoVariant) => (event: ChangeEvent<HTMLInputElement>) => {
		void addFiles(variant, event.target.files);
		// the same photo can be picked again through the same input
		event.target.value = '';
	};

	return (
		<FlexV gap={'20'} className={classNames(cls.screen, {}, [className])}>
			<Heading as={'h1'} size={'m'}>HEIC test</Heading>
			<Text size={'s'} color={'muted'}>
				Pick the same photo through each input. Use test photos only: a photo can carry its location.
			</Text>

			{PICKERS.map((picker) => (
				<label key={picker.variant} className={cls.picker}>
					<Text as={'span'} weight={'600'}>{picker.title}</Text>
					<Text as={'span'} size={'s'} color={'muted'} className={cls.mono}>{picker.hint}</Text>
					<input
						type={'file'}
						multiple
						accept={picker.accept}
						capture={'capture' in picker ? picker.capture : undefined}
						onChange={handlePick(picker.variant)}
					/>
				</label>
			))}

			{rows.length > 0 && (
				<ol className={cls.rows}>
					{rows.map((row) => (
						<li key={row.id} className={cls.row}>
							<FlexH justify={'between'} gap={'8'}>
								<Text as={'span'} weight={'700'}>{row.variant} · {row.format}</Text>
								<Text as={'span'} size={'s'} color={'muted'}>{row.status}</Text>
							</FlexH>
							<dl className={cls.details}>
								<dt>Name</dt>
								<dd>{row.file.name}</dd>
								<dt>Reported type</dt>
								<dd>{row.reportedType}</dd>
								<dt>Size</dt>
								<dd>{formatSize(row.file.size)} ({row.file.size} B)</dd>
								{row.result && (
									<>
										<dt>Result</dt>
										<dd className={cls.mono}>{row.result}</dd>
									</>
								)}
							</dl>
						</li>
					))}
				</ol>
			)}

			<FlexH gap={'12'}>
				<Button variant={'white'} fluid disabled={rows.length === 0 || isUploading} onClick={() => void uploadAll()}>
					{isUploading ? 'Uploading…' : 'Upload to Dropbox'}
				</Button>
				<Button variant={'outline'} disabled={rows.length === 0 || isUploading} onClick={clear}>Clear</Button>
			</FlexH>
		</FlexV>
	);
};

export default HeicTest;
