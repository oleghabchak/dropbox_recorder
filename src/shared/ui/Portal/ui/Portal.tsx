'use client';

import { createPortal } from 'react-dom';

import type { ReactNode } from 'react';

type PortalProps = {
	children: ReactNode;
	element?: HTMLElement;
};

const Portal = ({ children, element }: PortalProps) => {
	// `document` is unavailable during SSR — render nothing until we are on the client.
	if (typeof document === 'undefined') return null;

	return createPortal(children, element ?? document.body);
};

export default Portal;