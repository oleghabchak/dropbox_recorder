import { modalApi } from '@shared/lib/modal';
import { Button } from '@shared/ui/Button';

import { ExampleModal } from '../ExampleModal/ExampleModal.async';

type ExampleModalButtonProps = {
	className?: string;
};

// the call site holds no state and renders no modal — `modalApi.open` is a plain function
const ExampleModalButton = ({ className }: ExampleModalButtonProps) => (
	<Button className={className} onClick={() => modalApi.open(ExampleModal)}>Open modal</Button>
);

export default ExampleModalButton;