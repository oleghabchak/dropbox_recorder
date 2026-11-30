import { create } from 'zustand';

import type { ModalActions, ModalComponent, ModalProps, ModalState } from '../types/modal.types';

const initialState: ModalState = {
	modals: [],
};

// ids are only ever compared to each other, never rendered or persisted, so a tab-local counter is enough
let seq = 0;

const useModalStore = create<ModalState & ModalActions>()(
	(set) => ({
		...initialState,
		// identity is the component reference: that is what lets `open` be typed, and it removes the
		// need for a registry of string keys
		open: (Component, ...args) => set((state) => {
			const entryComponent = Component as ModalComponent;
			const nextProps = (args[0] ?? {}) as ModalProps;
			const isMounted = state.modals.some((modal) => modal.Component === entryComponent);

			// reopening an entry that is still leaving reuses it, so the list cannot grow an entry
			// per open and two copies of one modal cannot render on top of each other
			if (isMounted) return {
				modals: state.modals.map((modal) => (
					modal.Component === entryComponent ? { ...modal, props: nextProps, isOpen: true } : modal
				)),
			};

			seq += 1;

			return {
				modals: [
					...state.modals,
					{ id: String(seq), Component: entryComponent, props: nextProps, isOpen: true },
				],
			};
		}),
		// `close` only flips the flag — the entry stays mounted so its leave animation can run
		close: (Component) => set((state) => ({
			modals: state.modals.map((modal) => (
				modal.Component === (Component as ModalComponent) ? { ...modal, isOpen: false } : modal
			)),
		})),
		// an entry reopened while it was still leaving keeps its id, so a late `afterLeave` must not
		// drop the modal the viewer is looking at
		remove: (id) => set((state) => ({
			modals: state.modals.filter((modal) => modal.id !== id || modal.isOpen),
		})),
	}),
);

export { useModalStore };