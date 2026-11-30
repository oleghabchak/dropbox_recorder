import type { JSX } from 'react';

import { AppCounter } from '@entities/app';

import { ExampleButtons } from '../../ui/ExampleButtons/ExampleButtons';
import { ExampleIcons } from '../../ui/ExampleIcons/ExampleIcons';
import { ExampleImages } from '../../ui/ExampleImages/ExampleImages';
import { ExampleTypography } from '../../ui/ExampleTypography/ExampleTypography';

export const examples: { title: string; Component: JSX.Element }[] = [
	{
		title: 'Typography',
		Component: <ExampleTypography />,
	},
	{
		title: 'Buttons',
		Component: <ExampleButtons />,
	},
	{
		title: 'Counter with store',
		Component: <AppCounter />,
	},
	{
		title: 'Icons',
		Component: <ExampleIcons />,
	},
	{
		title: 'Images',
		Component: <ExampleImages />,
	},
];
