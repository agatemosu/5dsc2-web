import * as env from '$app/env/private';
import { redirect } from '@sveltejs/kit';

import type { RequestHandler } from './$types';

export const GET: RequestHandler = async () => {
	const url = new URL('/events', env.MATCH_EVENTS_URL);
	return redirect(308, url, { external: true });
};
