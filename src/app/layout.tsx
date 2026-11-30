import { Roboto } from 'next/font/google';

import type { Metadata } from 'next';
import type { ReactNode } from 'react';

// eslint-disable-next-line boundaries/dependencies -- the Next.js root layout is the app composition root and must wire core providers
import { ModalProvider } from '@core/providers/modalProvider';
// eslint-disable-next-line boundaries/dependencies -- the Next.js root layout is the app composition root and must wire core providers
import { ReactQueryProvider } from '@core/providers/reactQueryProvider';

// eslint-disable-next-line boundaries/dependencies -- the root layout loads global styles from core
import '@core/styles/index.scss';

const roboto = Roboto({
	variable: '--font-roboto',
	subsets: ['latin'],
	weight: ['400', '500', '600', '700'],
});

export const metadata: Metadata = {
	title: 'Kevych Solutions Next Template',
	description: 'Ready to use next template',
};

interface RootLayoutProps {
	children: ReactNode;
}

const RootLayout = ({ children }: RootLayoutProps) => (
	<html lang={'en'} data-scroll-behavior={'smooth'}>
		<body className={`${roboto.variable}`}>
			<ReactQueryProvider>
				<div className={'app'}>
					{children}
				</div>
				{/* a sibling of the page tree, so a route change does not unmount an open modal */}
				<ModalProvider />
			</ReactQueryProvider>
		</body>
	</html>
);

export default RootLayout;
