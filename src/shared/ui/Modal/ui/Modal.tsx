'use client';

import { Dialog, DialogBackdrop, DialogPanel, Transition } from '@headlessui/react';
import type { ReactNode } from 'react';

import { type ModalConfig, useModalDismiss } from '@shared/lib/modal';
import { type Additional, classNames } from '@shared/lib/utils/classNames';
import { Button } from '@shared/ui/Button';
import { Icon } from '@shared/ui/Icon';

import type { ModalSize } from '../model/types/modal.types';

import cls from './Modal.module.scss';
import CrossIcon from '@shared/assets/icons/cross.svg';

type ModalProps = ModalConfig & {
	className?: string;
	backdropClassName?: string;
	panelClassName?: string;
	bodyClassName?: string;
	children?: ReactNode;
	size?: ModalSize;
};

const Modal = (props: ModalProps) => {
	const {
		className,
		backdropClassName,
		panelClassName,
		bodyClassName,
		children,
		isOpen,
		size = 'm',
		onClose,
	} = props;

	const additional: Additional = [className, cls[`size-${size}`]];

	// `Dialog` has no `afterLeave` of its own; nested in a `Transition` it takes its open state from
	// it, which is the only way to tell the modal manager the leave animation has finished.
	const onDismissed = useModalDismiss();

	// `appear`, because the manager drops the entry once it has left: every open is then a fresh
	// mount with `show` already true, and Headless UI skips the enter transition on one without it.
	return (
		<Transition show={isOpen} appear afterLeave={onDismissed}>
			<Dialog className={classNames(cls.modal, {}, additional)} as={'div'} onClose={onClose}>
				<DialogBackdrop className={classNames(cls.modal__backdrop, {}, [backdropClassName])} transition>
					<DialogPanel className={classNames(cls.modal__content, {}, [panelClassName])} transition>
						<Button className={cls.modal__close} variant={'clear'} size={'custom'} onClick={onClose}>
							<Icon icon={<CrossIcon />} size={'24'} />
						</Button>
						<div className={classNames(cls['modal__content-body'], {}, [bodyClassName])}>
							{children}
						</div>
					</DialogPanel>
				</DialogBackdrop>
			</Dialog>
		</Transition>
	);
};

export default Modal;