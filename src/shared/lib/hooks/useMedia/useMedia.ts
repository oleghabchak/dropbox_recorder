'use client';

import { useEffect, useState } from 'react';

type UseMediaProps = {
	smallMobileBreakpoint?: number;
	mobileBreakpoint?: number;
	tabletBreakpoint?: number;
	pcBreakpoint?: number;
	largePcBreakpoint?: number;
};

export const useMedia = (props: UseMediaProps = {}) => {
	const [width, setWidth] = useState<number | null>(null);
	const {
		smallMobileBreakpoint = 374,
		mobileBreakpoint = 767,
		tabletBreakpoint = 1023,
		pcBreakpoint = 1279,
		largePcBreakpoint = 1439,
	} = props;

	useEffect(() => {
		const updateWidth = () => setWidth(window.innerWidth);

		updateWidth();
		window.addEventListener('resize', updateWidth);

		return () => window.removeEventListener('resize', updateWidth);
	}, []);

	const isBelow = (breakpoint: number) => width !== null && width <= breakpoint;

	return {
		isSmallMobile: isBelow(smallMobileBreakpoint),
		isMobile: isBelow(mobileBreakpoint),
		isTablet: isBelow(tabletBreakpoint),
		isPC: isBelow(pcBreakpoint),
		isLargePC: isBelow(largePcBreakpoint),
		width,
	};
};
