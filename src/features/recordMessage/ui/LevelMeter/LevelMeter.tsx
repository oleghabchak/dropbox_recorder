import { useEffect, useRef } from 'react';

import { classNames } from '@shared/lib/utils/classNames';

import { readLevel } from '../../lib/utils/audioLevel.util';
import { drawLevelBars } from '../../lib/utils/drawLevelBars.util';
import { LEVEL_HISTORY_LIMIT, LEVEL_METER, METER_STYLE } from '../../model/const/recorder.const';

import cls from './LevelMeter.module.scss';

type LevelMeterProps = {
	className?: string;
	analyser: AnalyserNode | null;
	isCompact?: boolean;
};

export const LevelMeter = ({ className, analyser, isCompact }: LevelMeterProps) => {
	const canvasRef = useRef<HTMLCanvasElement>(null);

	// subscribes to the analyser: samples on a fixed cadence, draws only when a sample lands
	useEffect(() => {
		const canvas = canvasRef.current;

		if (!canvas || !analyser) {
			return undefined;
		}

		const ratio = window.devicePixelRatio || 1;
		const buffer = new Uint8Array(analyser.fftSize);
		const levels: number[] = [];
		let frame = 0;
		let lastSample = 0;

		canvas.width = canvas.clientWidth * ratio;
		canvas.height = canvas.clientHeight * ratio;

		const render = (time: number) => {
			if (time - lastSample >= LEVEL_METER.SAMPLE_MS) {
				levels.push(readLevel(analyser, buffer));
				levels.splice(0, Math.max(0, levels.length - LEVEL_HISTORY_LIMIT));
				drawLevelBars(canvas, levels, METER_STYLE);
				lastSample = time;
			}

			frame = window.requestAnimationFrame(render);
		};

		frame = window.requestAnimationFrame(render);

		return () => window.cancelAnimationFrame(frame);
	}, [analyser]);

	return (
		<canvas ref={canvasRef} className={classNames(cls.meter, { [cls.compact]: isCompact }, [className])} aria-hidden />
	);
};
