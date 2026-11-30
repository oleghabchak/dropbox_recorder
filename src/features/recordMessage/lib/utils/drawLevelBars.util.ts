type DrawLevelBarsOptions = {
	color: string;
	faintColor: string;
	barWidth: number;
	gap: number;
	minBar: number;
};

// newest level on the right; empty slots on the left are drawn as faint dots so the track looks full
export const drawLevelBars = (canvas: HTMLCanvasElement, levels: readonly number[], options: DrawLevelBarsOptions) => {
	const context = canvas.getContext('2d');

	if (!context || !canvas.clientWidth) {
		return;
	}

	const ratio = canvas.width / canvas.clientWidth;
	const barWidth = options.barWidth * ratio;
	const step = (options.barWidth + options.gap) * ratio;
	const slots = Math.floor(canvas.width / step);
	const visible = levels.slice(-slots);
	const firstFilled = slots - visible.length;

	context.clearRect(0, 0, canvas.width, canvas.height);

	for (let slot = 0; slot < slots; slot += 1) {
		const level = slot >= firstFilled ? visible[slot - firstFilled] : 0;
		const barHeight = Math.max(options.minBar * ratio, level * canvas.height);

		context.fillStyle = slot >= firstFilled ? options.color : options.faintColor;
		context.beginPath();
		context.roundRect(slot * step, (canvas.height - barHeight) / 2, barWidth, barHeight, barWidth / 2);
		context.fill();
	}
};
