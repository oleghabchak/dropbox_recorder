import type { ComponentType } from 'react';

/** What `ModalProvider` injects into every modal it renders — a call site never passes these. */
export type ModalConfig = {
	isOpen?: boolean;
	onClose: () => void;
};

/** How the store keeps an entry's props: the array is heterogeneous, so props are widened on the way in. */
export type ModalProps = Record<string, unknown>;

/**
 * The constraint is `object`, not `ModalProps`: an `interface` has no implicit index signature, so
 * `P` would fail to infer for a modal whose props are declared with one.
 */
export type ModalComponent<P extends object = ModalProps> = ComponentType<P & ModalConfig>;

/**
 * Whatever the component needs beyond what the manager supplies — `ModalConfig` is subtracted
 * because `ModalProvider` is what passes `isOpen` and `onClose`. `P` is inferred from the component,
 * and whether it comes back with `ModalConfig` folded in or without it, the `Omit` lands on the same
 * thing.
 */
export type ModalOwnProps<P> = Omit<P, keyof ModalConfig>;

/**
 * Only declared keys can be required: a modal with no own props leaves `P` at an index signature,
 * which would otherwise read as one required key.
 */
type DeclaredKeys<T> = {
	[K in keyof T as string extends K ? never : number extends K ? never : K]: T[K];
};

type RequiredKeys<T> = { [K in keyof T]-?: object extends Pick<T, K> ? never : K }[keyof T];

/** Optional only while nothing in it is required, so opening a modal without its data stops compiling. */
export type ModalOpenArgs<P> = [RequiredKeys<DeclaredKeys<ModalOwnProps<P>>>] extends [never]
	? [props?: ModalOwnProps<P>]
	: [props: ModalOwnProps<P>];

export type ModalEntry = {
	id: string;
	Component: ModalComponent;
	props: ModalProps;
	isOpen: boolean;
};

export type ModalState = {
	modals: ModalEntry[];
};

export type ModalActions = {
	open: <P extends object>(Component: ModalComponent<P>, ...args: ModalOpenArgs<P>) => void;
	close: <P extends object>(Component: ModalComponent<P>) => void;
	remove: (id: string) => void;
};