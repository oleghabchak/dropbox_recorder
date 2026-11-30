import type { ReactNode } from 'react';

import { Header } from '@widgets/header';

interface PrivateLayoutProps {
	children: ReactNode;
}

const PrivateLayout = ({ children }: PrivateLayoutProps) => (
	<>
		<Header />
		<main className={'main'}>
			{children}
		</main>
	</>
);

export default PrivateLayout;