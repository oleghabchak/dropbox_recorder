'use client';

import { useCallback } from 'react';

import { modalApi, ModalDismissContext, type ModalEntry } from '@shared/lib/modal';

const ModalHost = ({ id, Component, props, isOpen }: ModalEntry) => {
	// stable per entry, so opening or closing any other modal does not re-render this subtree
	const dismiss = useCallback(() => modalApi.remove(id), [id]);
	const close = useCallback(() => modalApi.close(Component), [Component]);

	// the spread goes first: the manager owns `isOpen`/`onClose`, so entry props must not win
	return (
		<ModalDismissContext.Provider value={dismiss}>
			<Component {...props} isOpen={isOpen} onClose={close} />
		</ModalDismissContext.Provider>
	);
};

export default ModalHost;