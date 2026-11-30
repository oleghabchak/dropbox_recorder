'use client';

import { useState } from 'react';

import { useMutation } from '@tanstack/react-query';

import { recordingApi } from '@entities/recording';

import { activityLog } from '../../model/api/activityLog.api';
import { LogLevel } from '../../model/const/activityLog.const';
import type { SendRecordingVariables } from '../../model/types/recorder.types';
import { formatSize } from '../utils/formatRecording.util';

export const useSendRecording = () => {
	const [progress, setProgress] = useState(0);
	const { mutate, data, error, isPending, isSuccess, isError, reset } = useMutation({
		mutationFn: async ({ blob, ...request }: SendRecordingVariables) => {
			setProgress(0);
			activityLog.add(LogLevel.INFO, 'Requesting upload link');

			const { uploadUrl, fileName } = await recordingApi.createUploadLink(request);

			activityLog.add(LogLevel.INFO, 'Uploading to Dropbox', formatSize(blob.size));
			await recordingApi.uploadFile(uploadUrl, blob, setProgress);

			return fileName;
		},
		onSuccess: (fileName) => activityLog.add(LogLevel.SUCCESS, 'Placed in Dropbox', fileName),
		onError: (sendError) => activityLog.add(LogLevel.ERROR, 'Upload failed', sendError.message),
	});

	return { send: mutate, fileName: data, error, isPending, isSuccess, isError, progress, reset };
};
