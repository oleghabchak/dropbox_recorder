'use client';

import { useState } from 'react';

import type { ModalConfig } from '@shared/lib/modal';
import { Button } from '@shared/ui/Button';
import { Modal } from '@shared/ui/Modal';
import { FlexV } from '@shared/ui/Stack';
import { Text, TextBlock } from '@shared/ui/Typography';

type ExampleStateModalProps = ModalConfig & {
	/** Required on purpose: `modalApi.open(ExampleStateModal)` without it does not compile. */
	title: string;
};

const ExampleStateModal = ({ isOpen, title, onClose }: ExampleStateModalProps) => {
	// no `reset` on close anywhere: the manager unmounts the modal after its leave animation, so
	// this counter is new on every open
	const [count, setCount] = useState(0);

	return (
		<Modal isOpen={isOpen} size={'s'} onClose={onClose}>
			<FlexV align={'center'} gap={'16'}>
				<TextBlock title={title} text={`Local state: ${count}`} align={'center'} />
				<Button onClick={() => setCount((prev) => prev + 1)}>Increase</Button>
				<Text size={'s'} align={'center'}>Close and reopen — the count starts from zero again.</Text>
			</FlexV>
		</Modal>
	);
};

export default ExampleStateModal;