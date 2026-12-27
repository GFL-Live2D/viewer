import type { Handle, HandleServerError } from '@sveltejs/kit/hooks';
import { building } from '$app/env';
import { parseTheme, routeTheme } from '#lib/theme.ts';
import { URL_PARAM } from '#lib/urlSchema.ts';

export const handleError: HandleServerError = ({ kind, error, event }) => {
    if (kind !== 'unknown') return error;
    console.error('[viewer error]', event.url.pathname, error);
    return { message: 'Internal Error' };
};

export const handle: Handle = async ({ event, resolve }) => {
    const queryTheme = building ? null : parseTheme(event.url.searchParams.get(URL_PARAM.theme));
    const initial = queryTheme ?? routeTheme(event.route.id);
    const response = await resolve(event, {
        transformPageChunk: ({ html }) => html.replace('%theme%', initial ? ` data-theme="${initial}"` : ''),
    });

    response.headers.set('Content-Security-Policy', 'frame-ancestors *;');
    response.headers.delete('X-Frame-Options');

    return response;
};
