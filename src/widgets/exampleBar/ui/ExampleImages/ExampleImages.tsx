import { Image } from '@shared/ui/Image';
import { FlexH, FlexV } from '@shared/ui/Stack';

// Use `?url` to import an SVG as an image instead of a component
import exampleIconAsImg from '@shared/assets/icons/user.svg?url';
import exampleImg from '@shared/assets/images/example.jpg';

type ExampleImagesProps = {
	className?: string;
};

const ExampleImages = ({ className }: ExampleImagesProps) => (
	<FlexV gap={'10'} style={{ width: '100%' }}>
		<FlexH className={className} align={'center'} justify={'center'} gap={'10'}>
			<Image src={exampleImg} alt={'Image'} maxWidth={300} priority />
			<Image src={exampleIconAsImg} alt={'Image'} maxWidth={200} priority />
		</FlexH>
		<Image src={exampleImg} alt={'Image'} priority fluid />
	</FlexV>
);

export { ExampleImages };
