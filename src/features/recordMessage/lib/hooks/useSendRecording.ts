'use client';

import { useMutation } from '@tanstack/react-query';

import { recordingApi } from '@entities/recording';

import type { SendRecordingVariables } from '../../model/types/recorder.types';

export const useSendRecording = () => {
	const { mutate, data, error, isPending, isSuccess } = useMutation({
		mutationFn: async ({ blob, ...request }: SendRecordingVariables) => {
			const { uploadUrl, fileName } = await recordingApi.createUploadLink(request);

			await recordingApi.uploadFile(uploadUrl, blob);

			return fileName;
		},
	});

	return { send: mutate, fileName: data, error, isPending, isSuccess };
};
