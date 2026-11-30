'use client';

import { selectModals, useModalStore } from '@shared/lib/modal';

import ModalHost from './ModalHost';

/**
 * The single renderer for every modal opened through `modalApi`. Mount it once in the root layout,
 * inside the data providers a modal may consume and outside the page tree, so a route change does
 * not unmount an open modal.
 */
const ModalProvider = () => {
	const modals = useModalStore(selectModals);

	return (
		<>
			{modals.map((modal) => <ModalHost key={modal.id} {...modal} />)}
		</>
	);
};

export default ModalProvider;