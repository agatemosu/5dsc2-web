<script>
	import Layout from '#lib/components/Layout.svelte';
	import { displayRole } from '#lib/role.js';

	import Rules from './rules.md';

	let { data } = $props();
</script>

<Layout title="info">
	<div class="prose max-w-full font-inter prose-invert">
		<Rules />
	</div>

	<h2 class="mt-8 mb-4 text-2xl text-white">Staff</h2>
	<div class="space-y-6">
		{#each data.staffRoles as staffRole (staffRole.role)}
			<section>
				<h3 class="mb-3 text-xl text-white">{displayRole(staffRole.role)}</h3>
				<div
					class="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-3"
				>
					{#each staffRole.staff as staff (staff.osu.id)}
						<a
							href="https://osu.ppy.sh/users/{staff.osu.id}"
							target="_blank"
							aria-label="Ver perfil de {staff.osu.username} en osu!"
							class="flex min-w-0 items-center gap-3 overflow-clip bg-accent pr-3 text-white transition-colors hover:bg-accent/80"
						>
							<img src="https://a.ppy.sh/{staff.osu.id}" alt="" loading="lazy" class="size-16" />
							<span class="truncate">{staff.osu.username}</span>
						</a>
					{/each}
				</div>
			</section>
		{/each}
	</div>
</Layout>
