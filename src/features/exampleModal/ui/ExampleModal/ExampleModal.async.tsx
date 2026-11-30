import dynamic from 'next/dynamic';

import { Loader } from '@shared/ui/Loader';

// module-level `dynamic` on purpose: the store keys entries on component identity, so calling
// `dynamic()` inline at a call site would key a new entry on every render
const ExampleModalAsync = dynamic(() => import('./ExampleModal'), {
	loading: () => <Loader theme={'overlay'} />,
});

export { ExampleModalAsync as ExampleModal };