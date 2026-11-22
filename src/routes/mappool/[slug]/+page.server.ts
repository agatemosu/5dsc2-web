import { error } from '@sveltejs/kit';
import { definePageMetaTags } from 'svelte-meta-tags';

import { dates, isFutureAndProd } from '#lib/dates.ts';
import { StageType } from '#lib/enums.ts';
import { db } from '#lib/server/db/index.ts';

import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async (event) => {
	if (isFutureAndProd(dates.qualifiers.start)) {
		return error(403);
	}

	const pageTags = definePageMetaTags({
		title: 'Mappool',
	});

	const round = await db.query.rounds.findFirst({
		where: {
			slug: event.params.slug,
			mappoolPublishedAt: { lt: Temporal.Now.instant() },
		},
		with: {
			mappools: {
				with: {
					beatmap: {
						with: { beatmapset: true },
					},
				},
			},
		},
	});

	if (!round) {
		return error(404);
	}

	const rounds = await db.query.rounds.findMany({
		where: {
			stageType: { NOT: StageType.ShowMatch },
		},
		columns: { slug: true, name: true, mappoolPublishedAt: true },
	});

	return {
		rounds,
		round,
		...pageTags,
	};
};
