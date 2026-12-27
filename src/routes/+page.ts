import type { PageLoad } from './$types';
import { loadGunData } from '#lib/model-data/gun.ts';
import { subdomainMode } from '#lib/subdomain.ts';

export const prerender = true;

export const load: PageLoad = async () => {
    return {
        subdomainMode,
        ...(await loadGunData()),
    };
};
