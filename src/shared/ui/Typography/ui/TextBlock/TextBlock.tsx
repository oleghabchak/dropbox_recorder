import type { CSSProperties, ElementType, ReactNode } from 'react';

import type { SizeToken } from '@shared/types/sizes.types';
import { FlexV, type StackJustify } from '@shared/ui/Stack';

import { getAlignClass } from '../../lib/utils/getAlignClass.util';
import { getColorClass } from '../../lib/utils/getColorClass.util';
import { getSizeClass } from '../../lib/utils/getSizeClass.util';
import { getWeightClass } from '../../lib/utils/getWeightClass.util';
import type { TextAlign, TextColor, TextElementTag, TextSize, TextWeight } from '../../model/types/typography.types';
import Heading from '../Heading/Heading';
import Text from '../Text/Text';

// `as` is not generic here, unlike `Text`/`Heading`: this forwards to `FlexV` and exposes no
// element-specific attributes of its own
type TextBlockProps = {
	as?: ElementType;
	className?: string;
	titleClassName?: string;
	textClassName?: string;
	style?: CSSProperties;
	title?: string | ReactNode;
	text?: string | ReactNode;
	color?: TextColor;
	size?: TextSize;
	align?: TextAlign;
	weight?: TextWeight;
	/** Appearance and document outline are separate: pass `'p'` when the block is decorative. */
	titleTag?: TextElementTag;
	textTag?: TextElementTag;
	justify?: StackJustify;
	gap?: SizeToken;
};

const TextBlock = (props: TextBlockProps) => {
	const {
		as,
		className,
		titleClassName,
		textClassName,
		style,
		title,
		text,
		color,
		size,
		align,
		weight,
		titleTag,
		textTag,
		justify,
		gap = '8',
	} = props;

	// a block with nothing to say renders no wrapper, so a parent `gap` does not paint an empty row
	if (!title && !text) return null;

	return (
		<FlexV as={as} className={className} style={style} justify={justify} gap={gap}>
			{title && (
				<Heading
					as={titleTag ?? 'h2'}
					className={titleClassName}
					size={getSizeClass('title', size)}
					color={getColorClass('title', color)}
					weight={getWeightClass('title', weight)}
					align={getAlignClass('title', align)}
				>
					{title}
				</Heading>
			)}
			{text && (
				<Text
					as={textTag ?? 'p'}
					className={textClassName}
					size={getSizeClass('text', size)}
					color={getColorClass('text', color)}
					weight={getWeightClass('text', weight)}
					align={getAlignClass('text', align)}
				>
					{text}
				</Text>
			)}
		</FlexV>
	);
};

export default TextBlock;
