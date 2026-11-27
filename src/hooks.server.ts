import type { Handle } from '@sveltejs/kit/hooks';

import { dates, isPastAndProd } from '#lib/dates.ts';
import * as auth from '#lib/server/auth.ts';

const handleAuth: Handle = async ({ event, resolve }) => {
	if (event.url.pathname.startsWith('/api')) {
		event.locals.apiKey = event.request.headers.get('x-api-key');

		return resolve(event);
	}

	if (isPastAndProd(dates.grandfinals.end)) {
		return resolve(event);
	}

	const sessionToken = event.cookies.get(auth.sessionCookieName);

	if (!sessionToken) {
		event.locals.user = null;
		event.locals.session = null;

		return resolve(event);
	}

	const { session, user } = await auth.validateSessionToken(sessionToken);

	if (session) {
		auth.setSessionTokenCookie(event, sessionToken, session.expiresAt);
	} else {
		auth.deleteSessionTokenCookie(event);
	}

	event.locals.user = user;
	event.locals.session = session;

	return resolve(event);
};

export const handle: Handle = handleAuth;
