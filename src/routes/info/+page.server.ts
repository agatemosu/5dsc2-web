import { definePageMetaTags } from 'svelte-meta-tags';

import { StaffRole } from '#lib/enums.ts';
import { db } from '#lib/server/db/index.ts';

export const load = async () => {
	const pageTags = definePageMetaTags({
		title: 'Info',
	});

	const staff = await db.query.staff.findMany({
		with: {
			osu: {
				columns: { id: true, username: true },
			},
			roles: {
				columns: { role: true },
			},
		},
	});

	const staffRoles = Object.values(StaffRole).map((role) => {
		return {
			role,
			staff: staff.filter((s) => s.roles.some((r) => r.role === role)),
		};
	});

	return {
		staffRoles,
		...pageTags,
	};
};
