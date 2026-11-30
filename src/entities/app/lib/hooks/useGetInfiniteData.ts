'use client';

import { useEffect } from 'react';

import { useInfiniteQuery } from '@tanstack/react-query';

import { DEFAULT_TAKE } from '@shared/const/params.const';
import { errorHandler } from '@shared/lib/utils/errorHandler';
import type { BaseParams } from '@shared/types/api.types';

import { appApi } from '../../model/api/app.api';
import { appKeys } from '../../model/const/app.keys';

const useGetInfiniteData = (params?: Omit<BaseParams, 'lastCursor'>) => {
	const { take } = params || {};

	const {
		data,
		isLoading,
		isSuccess,
		isError,
		error,
		fetchNextPage,
		hasNextPage,
		isFetchingNextPage,
	} = useInfiniteQuery({
		queryKey: appKeys.infiniteData(params),

		queryFn: ({ pageParam }) =>
			appApi.getInfiniteData({
				lastCursor: pageParam?.lastCursor,
				take: take || DEFAULT_TAKE,
			}),

		initialPageParam: { lastCursor: '' },

		getNextPageParam: (lastPage) => {
			if (lastPage.meta?.hasNext) {
				return { lastCursor: lastPage.meta.lastCursor };
			}

			return undefined;
		},

		// Set the desired staleTime
		staleTime: 5 * 60 * 1000,

		// Configure the data shape as needed
		select: (data) => ({
			pages: data.pages.flatMap(p => p.data),
			pageParams: data.pageParams,
			meta: data.pages[data.pages.length - 1]?.meta,
		}),
	});

	useEffect(() => {
		if (isError) errorHandler(error);
	}, [isError, error]);

	return {
		data: data?.pages ?? [],
		isLoading,
		isSuccess,
		isError,
		fetchNextPage,
		hasNextPage,
		isFetchingNextPage,
	};
};

export { useGetInfiniteData };
