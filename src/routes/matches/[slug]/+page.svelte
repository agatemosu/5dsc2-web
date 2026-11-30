<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { blur } from 'svelte/transition';

	import Layout from '#lib/components/Layout.svelte';
	import Match from '#lib/components/Match.svelte';
	import type { MatchWithPlayers, MatchWithPotentials } from '#lib/types.ts';

	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	function getPotentials(match: MatchWithPlayers) {
		return data.round.matches.filter((potentialMatch) => {
			if (potentialMatch.parentMatchId !== match.id) return false;

			if (match.teamBlueId !== null) {
				return potentialMatch.teamBlueId === match.teamBlueId;
			}

			if (match.teamRedId !== null) {
				return potentialMatch.teamRedId === match.teamRedId;
			}

			return true;
		});
	}

	let matchesWithPotentials = $derived(
		data.round.matches
			.filter((match) => !match.parentMatchId)
			.map((match): MatchWithPotentials => ({
				...match,
				potentialMatches:
					match.teamBlueId !== null && match.teamRedId !== null ? null : getPotentials(match),
			})),
	);

	let search = $state('');

	let filteredMatches = $derived(
		matchesWithPotentials.filter((match) => {
			const query = search.toLowerCase().trim();

			if (!query) return true;

			return (
				match.red?.osu.username.toLowerCase().includes(query) ||
				match.blue?.osu.username.toLowerCase().includes(query) ||
				match.potentialMatches?.some(
					(potentialMatch) =>
						potentialMatch.red?.osu.username.toLowerCase().includes(query) ||
						potentialMatch.blue?.osu.username.toLowerCase().includes(query),
				)
			);
		}),
	);
</script>

<Layout title="partidos">
	<div class="flex min-w-0 scrollbar-thin gap-2.5 overflow-x-auto">
		{#each data.rounds as round (round.slug)}
			{#if round.mappoolPublishedAt && Temporal.Instant.compare(Temporal.Now.instant(), round.mappoolPublishedAt) >= 0}
				<a
					href={resolve('/matches/[slug]', { slug: round.slug })}
					class={[
						'shrink-0 px-5 py-3 text-sm text-white',
						page.params.slug === round.slug ? 'bg-accent' : 'bg-gray',
					]}
				>
					{round.name}
				</a>
			{:else}
				<div class="shrink-0 cursor-not-allowed bg-dark px-5 py-3 text-sm text-white">
					{round.name}
				</div>
			{/if}
		{/each}
	</div>

	<div class="py-5 text-4xl text-white">{data.round.name}</div>

	<input
		type="search"
		bind:value={search}
		placeholder="buscar jugador..."
		class="w-full bg-gray px-4 py-3 text-white outline-none placeholder:text-gray-2"
		aria-label="Buscar jugador"
	/>

	{#key page.params.slug}
		<div
			out:blur={{ duration: 200 }}
			in:blur={{ delay: 200, duration: 200 }}
			class="flex w-full flex-1 flex-col gap-10 overflow-x-auto py-5"
		>
			{#each filteredMatches as match (match.id)}
				<Match bestOf={data.round.bestOf ?? 0} {match} />
			{/each}
		</div>
	{/key}
</Layout>
