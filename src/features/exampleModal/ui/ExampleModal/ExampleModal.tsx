import type { ModalConfig } from '@shared/lib/modal';
import { Modal } from '@shared/ui/Modal';

// a modal with no own props: `modalApi.open(ExampleModal)` needs no second argument
const ExampleModal = ({ isOpen, onClose }: ModalConfig) => (
	<Modal isOpen={isOpen} size={'l'} onClose={onClose}>
		Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aliquam commodi earum expedita laborum libero
		magni, maiores nemo nostrum, omnis possimus ratione repudiandae totam? Doloremque error fugiat odit sint.
		Accusamus aliquam amet architecto asperiores at atque aut culpa cumque dignissimos distinctio dolor dolorem
		dolores ducimus eos, error eveniet, ex explicabo fuga fugit id impedit ipsa, laboriosam magni molestiae nam
		officia perspiciatis placeat quae quisquam quos reiciendis reprehenderit sunt temporibus totam unde ut
		voluptatum! Atque cum deserunt dolor eius enim error eum exercitationem fuga laboriosam laborum mollitia
		nisi, nostrum odio odit omnis perferendis perspiciatis quisquam ratione, repellendus reprehenderit sunt
		suscipit velit. Animi beatae cumque cupiditate delectus earum illum ipsam laudantium, omnis, perferendis
		quas quos sed voluptatibus? Ducimus enim, id ipsum necessitatibus rerum sint tempora. Amet autem doloremque
		earum eos est ex, facere ipsum iusto laudantium libero maiores minima minus nihil nobis non nulla provident
		quaerat quas quasi quia quisquam quod ratione reiciendis saepe temporibus totam voluptate! Harum libero
		pariatur quibusdam rem vero. Aperiam at consectetur cumque dolorem eum eveniet facere hic illo iure labore,
		molestias possimus praesentium reiciendis rerum saepe similique temporibus unde! Aliquid dolorem eveniet
		iusto laudantium libero optio quasi quo sed sit vero. Accusantium architecto at, consectetur consequatur
		consequuntur dignissimos dolorum explicabo in incidunt odit perspiciatis possimus quia quis reprehenderit
		repudiandae, vel, veritatis voluptas voluptatibus? Perspiciatis, suscipit totam. Eius, illo, voluptatem!
		Accusantium adipisci atque, enim natus quidem recusandae tenetur vitae? Ad commodi consequuntur distinctio,
		eligendi illum iure libero magni non, nulla qui tempora tempore totam veritatis! Accusantium architecto at
		aut autem beatae cupiditate dicta distinctio dolor dolore ducimus eos esse fugiat harum laudantium magni
		minima minus molestias nemo nihil nobis praesentium, quaerat quam quo rem repellat sapiente similique sint
		sunt suscipit, tempora tempore ut vel veniam vero vitae voluptate voluptatibus. Accusantium, asperiores eius
		error expedita magni minima nesciunt quibusdam sit.
	</Modal>
);

export default ExampleModal;