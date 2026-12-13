<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLButtonAttributes } from 'svelte/elements';

	interface Props extends HTMLButtonAttributes {
		variant?: 'primary' | 'soft' | 'ghost' | 'outline';
		size?: 'sm' | 'md' | 'lg';
		href?: string;
		children: Snippet;
	}

	let { variant = 'primary', size = 'md', href, children, class: className = '', ...rest }: Props = $props();

	const base =
		'inline-flex items-center justify-center gap-2 rounded-lg font-bold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]';

	const variants = {
		primary: 'bg-brand-500 text-white hover:bg-brand-600 shadow-xs',
		soft: 'bg-brand-50 text-brand-600 hover:bg-brand-100 dark:bg-brand-500/15 dark:text-brand-300 dark:hover:bg-brand-500/25',
		ghost: 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800',
		outline:
			'border border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
	};

	const sizes = {
		sm: 'h-9 px-3.5 text-xs',
		md: 'h-11 px-5 text-sm',
		lg: 'h-12 px-6 text-sm'
	};

	const classes = $derived(`${base} ${variants[variant]} ${sizes[size]} ${className}`);
</script>

{#if href}
	<a {href} class={classes}>{@render children()}</a>
{:else}
	<button class={classes} {...rest}>{@render children()}</button>
{/if}
