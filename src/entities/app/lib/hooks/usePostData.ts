'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';

import { errorHandler } from '@shared/lib/utils/errorHandler';

import { appApi } from '../../model/api/app.api';
import { appKeys } from '../../model/const/app.keys';

const usePostData = () => {
	const queryClient = useQueryClient();

	const { mutate, mutateAsync, isPending, isError, isSuccess } = useMutation({
		mutationFn: appApi.postData,

		// Invalidate the necessary keys to refresh the cache
		onSuccess: () => queryClient.invalidateQueries({ queryKey: appKeys.infiniteData() }),
		onError: errorHandler,
	});

	return { mutate, mutateAsync, isPending, isSuccess, isError };
};

export { usePostData };
