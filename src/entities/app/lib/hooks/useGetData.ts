'use client';

import { useEffect } from 'react';

import { useQuery } from '@tanstack/react-query';

import { errorHandler } from '@shared/lib/utils/errorHandler';

import { appApi } from '../../model/api/app.api';
import { appKeys } from '../../model/const/app.keys';

const useGetData = ({ dataId }: { dataId: string }) => {
	const { data, isLoading, isSuccess, isError, error } = useQuery({
		queryKey: appKeys.dataById(dataId),
		queryFn: () => appApi.getData(dataId),

		// Set the desired staleTime
		staleTime: 5 * 60 * 1000,

		// Update the `enabled` logic if necessary
		enabled: !!dataId,
	});

	useEffect(() => {
		if (isError) errorHandler(error);
	}, [isError, error]);

	return { data, isLoading, isSuccess, isError };
};

export { useGetData };
