import type { ReactElement } from 'react';

import type { LoaderProps, LoaderTheme } from '../../model/types/loader.types';
import { DefaultLoader } from '../DefaultLoader/DefaultLoader';
import { FluidLoader } from '../FluidLoader/FluidLoader';
import { OverlayLoader } from '../OverlayLoader/OverlayLoader';

const Loader = ({ theme = 'default', ...rest }: LoaderProps) => {
	const loaderMap: Record<LoaderTheme, ReactElement> = {
		default: <DefaultLoader {...rest} />,
		fluid: <FluidLoader {...rest} />,
		overlay: <OverlayLoader {...rest} />,
	};

	return loaderMap[theme];
};

export default Loader;