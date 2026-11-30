import { FlexH, FlexV } from '@shared/ui/Stack';
import { Heading, Text, TextBlock } from '@shared/ui/Typography';

import cls from './ExampleTypography.module.scss';

type ExampleTypographyProps = {
	className?: string;
};

const ExampleTypography = ({ className }: ExampleTypographyProps) => (
	<FlexV className={className} align={'center'} gap={'16'}>
		<FlexH align={'center'} justify={'center'} gap={'16'} wrap>
			<Text size={'s'}>size s</Text>
			<Text size={'m'}>size m</Text>
			<Text size={'l'}>size l</Text>
			{/* off the scale: there is no `.custom` rule, so this module owns the size unopposed */}
			<Text size={'custom'} className={cls.custom}>size custom</Text>
		</FlexH>
		<FlexH align={'center'} justify={'center'} gap={'16'} wrap>
			<Text weight={'400'}>weight 400</Text>
			<Text weight={'500'}>weight 500</Text>
			<Text weight={'600'}>weight 600</Text>
			<Text weight={'700'}>weight 700</Text>
		</FlexH>
		<FlexH className={cls.surface} align={'center'} justify={'center'} gap={'16'} wrap>
			<Text color={'white'}>color white</Text>
			{/* `inherit` lets the surface own the colour instead of a module out-specifying a kit class */}
			<Text color={'inherit'}>color inherit</Text>
		</FlexH>
		{/* `as` decides the tag, `size` decides the look — this one must not join the document outline */}
		<Heading as={'p'} size={'m'} align={'center'}>Heading styling on a p</Heading>
		<TextBlock
			titleTag={'p'}
			title={'TextBlock'}
			text={'One value per element when the two differ: size={{ title: \'m\', text: \'s\' }}'}
			size={{ title: 'm', text: 's' }}
			align={'center'}
			gap={'4'}
		/>
	</FlexV>
);

export { ExampleTypography };
