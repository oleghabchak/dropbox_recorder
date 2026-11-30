import type { ReactNode } from 'react';

import { Header } from '@widgets/header';

interface PublicLayoutProps {
	children: ReactNode;
}

const PublicLayout = ({ children }: PublicLayoutProps) => (
	<>
		<Header />
		<main className={'main'}>
			{children}
		</main>
	</>
);

export default PublicLayout;