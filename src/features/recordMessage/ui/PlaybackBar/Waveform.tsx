import { classNames } from '@shared/lib/utils/classNames';
import { FlexH } from '@shared/ui/Stack';

import { toWaveformBars } from '../../lib/utils/waveform.util';

import cls from './PlaybackBar.module.scss';

type WaveformProps = {
	levels: readonly number[];
	ratio: number;
};

// two identical bar rows; the white one is clipped to the played part
export const Waveform = ({ levels, ratio }: WaveformProps) => {
	const bars = toWaveformBars(levels);
	const renderBars = () => bars.map(bar => (
		<span key={bar.id} className={cls.waveBar} style={{ height: bar.height }} />
	));

	return (
		<span className={cls.wave} aria-hidden>
			<FlexH as={'span'} align={'center'} justify={'between'} className={cls.layer}>{renderBars()}</FlexH>
			<FlexH
				as={'span'}
				align={'center'}
				justify={'between'}
				className={classNames(cls.layer, {}, [cls.played])}
				style={{ clipPath: `inset(0 ${100 - ratio * 100}% 0 0)` }}
			>
				{renderBars()}
			</FlexH>
		</span>
	);
};
