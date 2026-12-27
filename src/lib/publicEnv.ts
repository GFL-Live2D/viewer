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

export const PUBLIC_MIRROR_URL = 'https://rawcdn.githack.com/GFL-Live2D/dump/527aac9245c06444d5d0259be843740915b715fd';
