import { modalApi } from '@shared/lib/modal';
import { Button } from '@shared/ui/Button';

import { ExampleStateModal } from '../ExampleStateModal/ExampleStateModal.async';

type ExampleStateModalButtonProps = {
	className?: string;
};

// props required by the modal are required here too — dropping the second argument fails the build
const ExampleStateModalButton = ({ className }: ExampleStateModalButtonProps) => (
	<Button
		className={className}
		variant={'black'}
		onClick={() => modalApi.open(ExampleStateModal, { title: 'Modal with props' })}
	>
		Open modal with props
	</Button>
);

export default ExampleStateModalButton;
