<script lang="ts">
	let {
		data,
		format = (n: number) => String(n),
		height = 220
	}: {
		data: { label: string; value: number }[];
		format?: (n: number) => string;
		height?: number;
	} = $props();

	const W = 600;
	const padX = 8;
	const padTop = 14;
	const padBottom = 28;

	const max = $derived(Math.max(1, ...data.map((d) => d.value)));
	const plotH = $derived(height - padTop - padBottom);
	const step = $derived((W - padX * 2) / Math.max(1, data.length));
	const barW = $derived(step * 0.6);
</script>

<svg viewBox="0 0 {W} {height}" class="w-full" role="img" aria-label="نمودار فروش">
	<defs>
		<linearGradient id="bar-grad" x1="0" y1="0" x2="0" y2="1">
			<stop offset="0%" style="stop-color: var(--color-brand-400)" />
			<stop offset="100%" style="stop-color: var(--color-accent-500)" />
		</linearGradient>
	</defs>

	{#each [0, 0.25, 0.5, 0.75, 1] as t}
		<line
			x1={padX}
			x2={W - padX}
			y1={padTop + plotH * (1 - t)}
			y2={padTop + plotH * (1 - t)}
			class="stroke-slate-200 dark:stroke-slate-800"
			stroke-dasharray="3 4"
		/>
	{/each}

	{#each data as d, i}
		{@const h = (d.value / max) * plotH}
		{@const x = padX + (data.length - 1 - i) * step + (step - barW) / 2}
		<rect
			{x}
			y={padTop + plotH - Math.max(h, d.value > 0 ? 2 : 0)}
			width={barW}
			height={Math.max(h, d.value > 0 ? 2 : 0)}
			rx="4"
			fill="url(#bar-grad)"
		>
			<title>{d.label}: {format(d.value)}</title>
		</rect>
		<text x={x + barW / 2} y={height - 8} text-anchor="middle" font-size="10" class="fill-slate-400">
			{d.label}
		</text>
	{/each}
</svg>