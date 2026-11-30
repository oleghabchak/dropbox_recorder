'use client';

import { createContext, useContext } from 'react';

/**
 * Carries the identity of the rendered entry down to the overlay, which is why this is a context and
 * not a prop: the overlay (`Modal`) sits one or more levels below the modal component, so a prop
 * would have to be declared and forwarded by every modal and every wrapper in between — and
 * forgetting it breaks the unmount silently.
 *
 * `undefined` outside `ModalProvider` on purpose: an overlay used as a plain controlled component
 * then just closes and stays mounted, with no branch of its own.
 */
const ModalDismissContext = createContext<(() => void) | undefined>(undefined);

const useModalDismiss = () => useContext(ModalDismissContext);

export { ModalDismissContext, useModalDismiss };