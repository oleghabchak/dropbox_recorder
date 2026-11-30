'use client';

import { QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import type { ReactNode } from 'react';

import { envConfig } from '@shared/config/env/env.config';
import { queryClient } from '@shared/config/reactQuery/queryClient.config';

type ReactQueryProviderProps = {
	children: ReactNode;
};

const ReactQueryProvider = ({ children }: ReactQueryProviderProps) => (
	<QueryClientProvider client={queryClient}>
		{children}
		{envConfig.NODE_ENV === 'development' && (
			<ReactQueryDevtools initialIsOpen={false} buttonPosition={'bottom-right'} />
		)}
	</QueryClientProvider>
);

export default ReactQueryProvider;
