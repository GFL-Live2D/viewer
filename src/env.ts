import { defineEnvVars } from '@sveltejs/kit/env';

const optional = (value: string | undefined) => value || undefined;

export const variables = defineEnvVars({
    PUBLIC_CDN_URL: { public: true, schema: optional },
    PUBLIC_DOMAIN: { public: true, schema: optional },
    PUBLIC_SUBDOMAIN_MODE: { public: true, schema: optional },
});
