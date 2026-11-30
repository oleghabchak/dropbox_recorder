import dynamic from 'next/dynamic';

import { Loader } from '@shared/ui/Loader';

const ExampleStateModalAsync = dynamic(() => import('./ExampleStateModal'), {
	loading: () => <Loader theme={'overlay'} />,
});

export { ExampleStateModalAsync as ExampleStateModal };