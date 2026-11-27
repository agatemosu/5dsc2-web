<script lang="ts">
	import Layout from '#lib/components/Layout.svelte';
	import { dates, isPastAndProd } from '#lib/dates.js';

	import RegisterForm from './RegisterForm.svelte';

	let props = $props();
</script>

<Layout title="registro">
	{#if isPastAndProd(dates.grandfinals.end)}
		<h2 class="mb-2 text-center text-2xl text-white">registros cerrados</h2>
		<p class="text-center text-neutral-400">
			Los registros para 5 Digit Spanish Cup (2026) están cerrados.
		</p>
	{:else}
		<RegisterForm {...props} />
	{/if}
</Layout>
