import { env } from '#lib/publicEnv.ts';

const STATIC_BUILD = import.meta.env.VITE_BUILD_TARGET === 'static';

export const subdomainMode = !STATIC_BUILD && env.PUBLIC_SUBDOMAIN_MODE === '1';

export function extractSubdomain(host: string): string {
    const parts = host.split(':')[0].split('.');

    if (parts[parts.length - 1] === 'localhost') {
        return parts.length > 1 ? parts[0] : '';
    }
    return parts.length > 2 ? parts[0] : '';
}

const RESERVED = new Set(['gfl', 'live2d', 'l2d', 'gun', 'www']);

export function modelSubdomain(host: string): string {
    if (!subdomainMode) return '';
    const label = extractSubdomain(host);
    return RESERVED.has(label) ? '' : label;
}
