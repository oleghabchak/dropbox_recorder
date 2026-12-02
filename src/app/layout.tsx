import { Roboto } from 'next/font/google';

import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';

// eslint-disable-next-line boundaries/dependencies -- the Next.js root layout is the app composition root and must wire core providers
import { ModalProvider } from '@core/providers/modalProvider';
// eslint-disable-next-line boundaries/dependencies -- the Next.js root layout is the app composition root and must wire core providers
import { ReactQueryProvider } from '@core/providers/reactQueryProvider';
// eslint-disable-next-line boundaries/dependencies -- the Next.js root layout is the app composition root and must wire core providers
import { ServiceWorkerProvider } from '@core/providers/serviceWorkerProvider';

// eslint-disable-next-line boundaries/dependencies -- the root layout loads global styles from core
import '@core/styles/index.scss';

const roboto = Roboto({
	variable: '--font-roboto',
	subsets: ['latin'],
	weight: ['400', '500', '600', '700'],
});

export const metadata: Metadata = {
	title: 'Recorder test',
	description: 'Records a voice message or a short video and uploads it to a Dropbox test folder.',
	appleWebApp: {
		title: 'Recorder',
		statusBarStyle: 'black-translucent',
	},
};

export const viewport: Viewport = {
	themeColor: '#000000',
	colorScheme: 'dark',
	viewportFit: 'cover',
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
				<ServiceWorkerProvider />
			</ReactQueryProvider>
		</body>
	</html>
);

export default RootLayout;
