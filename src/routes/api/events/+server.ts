import * as env from '$app/env/private';

import type { RequestHandler } from './$types';

export const GET: RequestHandler = async () => {
	const url = new URL('/events', env.MATCH_EVENTS_URL);
	return new Response(null, {
		status: 308,
		headers: {
			Location: url.toString(),
			'Access-Control-Allow-Origin': 'http://127.0.0.1:24050',
		},
	});
};
