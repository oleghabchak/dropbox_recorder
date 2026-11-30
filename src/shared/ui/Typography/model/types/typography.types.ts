import type { Align } from '@shared/types/layout.types';
import type { SizePreset, Weight } from '@shared/types/sizes.types';
import type { BaseColorTheme } from '@shared/types/themes.types';

export type TextElement = 'title' | 'text';

/**
 * A named subset, not a passthrough to `color: <anything>` — adding a colour to text is a deliberate
 * edit in two places (this union and `Text.module.scss`). `inherit` is first-class: it lets a coloured
 * surface, a link or a hover state own the colour without the module fighting a kit class.
 */
export type TextColorTheme = BaseColorTheme | 'inherit' | 'muted';

/** `custom` emits no size class on purpose, so the caller's own CSS owns font-size/line-height. */
export type TextSizePreset = SizePreset | 'custom';

/** Narrowed to what the stylesheet emits — the font is loaded at 400/500/600/700 only. */
export type TextWeightPreset = Extract<Weight, '400' | '500' | '600' | '700'>;

export type TextElementTag = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span';

/**
 * The `TextBlock` API and nothing else: one value when both parts share it, one value per element
 * when they differ (`size={{ title: 'l', text: 'm' }}`). Separate `titleX`/`textX` props would double
 * the surface for the common case; a single value with no override would force the caller to abandon
 * `TextBlock` exactly when it is most useful.
 */
export type TextAlign = Align | { title?: Align; text?: Align };

export type TextWeight = TextWeightPreset | { title?: TextWeightPreset; text?: TextWeightPreset };

export type TextColor = TextColorTheme | { title?: TextColorTheme; text?: TextColorTheme };

export type TextSize = TextSizePreset | { title?: TextSizePreset; text?: TextSizePreset };
