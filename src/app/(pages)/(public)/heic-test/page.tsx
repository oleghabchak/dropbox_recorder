import type { Metadata } from 'next';

import HeicTestPage from './ui/HeicTestPage/HeicTestPage';

// a temporary test page: nothing links to it, and search engines are told to skip it
export const metadata: Metadata = {
	title: 'HEIC test',
	robots: { index: false, follow: false },
};

const Page = () => <HeicTestPage />;

export default Page;
