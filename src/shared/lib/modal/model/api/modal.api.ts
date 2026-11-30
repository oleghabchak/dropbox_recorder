import { useModalStore } from '../store/modal.store';
import type { ModalComponent, ModalOpenArgs } from '../types/modal.types';

/**
 * Deliberately a plain object of functions, not a hook: `getState()` reads the store outside React,
 * so a modal can be opened from an event handler, a util, a query callback or another store — and a
 * call site never subscribes to modal state it does not render.
 */
export const modalApi = {
	open: <P extends object>(Component: ModalComponent<P>, ...args: ModalOpenArgs<P>) =>
		useModalStore.getState().open(Component, ...args),
	close: <P extends object>(Component: ModalComponent<P>) =>
		useModalStore.getState().close(Component),
	// for `ModalProvider` only — called once the overlay has finished leaving, so the modal unmounts
	// and its state does not come back on the next open
	remove: (id: string) => useModalStore.getState().remove(id),
};