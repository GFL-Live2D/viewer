import * as runtime from '$app/env/public';

const dynamic = runtime as Record<string, string | undefined>;
const vars = import.meta.env as Record<string, string | undefined>;

function read(name: string): string | undefined {
    return dynamic[name] || vars[name];
}

export const env = {
    get PUBLIC_CDN_URL() {
        return read('PUBLIC_CDN_URL');
    },
    get PUBLIC_DOMAIN() {
        return read('PUBLIC_DOMAIN');
    },
    get PUBLIC_SUBDOMAIN_MODE() {
        return read('PUBLIC_SUBDOMAIN_MODE');
    },
};

const STATIC_BUILD = import.meta.env.VITE_BUILD_TARGET === 'static';

export const PUBLIC_MIRROR_URL = 'https://rawcdn.githack.com/GFL-Live2D/dump/7e08d0e1bed7bcc5da56d4c69429d6af37f5ae8b';

export function assetBaseUrl(): string {
    if (env.PUBLIC_CDN_URL) return env.PUBLIC_CDN_URL;
    return STATIC_BUILD ? PUBLIC_MIRROR_URL : '/assets';
}
