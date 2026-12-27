import type { PageLoad } from './$types';
import { loadGunData } from '$lib/model-data/gun';
import { subdomainMode } from '$lib/subdomain';

export const prerender = true;

export const load: PageLoad = async () => {
    return {
        subdomainMode,
        ...(await loadGunData()),
    };
};
