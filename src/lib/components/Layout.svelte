<script lang="ts">
	import type { Snippet } from 'svelte';

	import TituloSuperGrande from './TituloSuperGrande.svelte';

	interface Props {
		children: Snippet;
		title?: string;
		extra?: Snippet;
	}

	let { children, extra, title }: Props = $props();
</script>

<div class={['grid flex-1 md:mt-20', title ? 'max-2xl:gap-20 2xl:grid-cols-2' : null]}>
	{#if title}
		<div class="top-40 flex max-w-3xl flex-col gap-5 self-start max-md:hidden 2xl:sticky">
			<TituloSuperGrande />

			<div class="flex items-center justify-center bg-accent px-32 py-5 text-4xl text-white">
				{title}
			</div>

			{#if extra}
				{@render extra()}
			{/if}
		</div>
	{/if}
	<div class="relative flex min-w-0 flex-col overflow-auto bg-dark p-5 md:mx-5">
		{@render children()}
	</div>
</div>
