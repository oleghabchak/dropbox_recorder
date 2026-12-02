import type { Metadata } from 'next';

import SharePage from './ui/SharePage/SharePage';

export const metadata: Metadata = {
	title: 'Shared photo',
};

const Page = () => <SharePage />;

export default Page;
