import type { Live2DModelIndex } from '$lib/model-data/live2d';
import { displayVariant, pathSlug, shareLabel, shareQueryLabel } from '$lib/modelResolve';
import { URL_PARAM } from '$lib/urlSchema';

interface Origin {
    protocol: string;
    host: string;
    subdomainMode: boolean;
    subdomain: string;
    apex?: string;
}

interface Selection {
    model?: Live2DModelIndex;
    variant?: string;
    hideUI?: boolean;
    transparent?: boolean;
    only?: boolean;
    readable?: boolean;
}

export type ShareContext = Origin & Pick<Selection, 'variant'>;
export type EmbedContext = Origin & Pick<Selection, 'variant' | 'transparent' | 'readable'>;

export function apexHost(host: string, subdomain: string, apex = ''): string {
    if (subdomain) return host.slice(host.indexOf('.') + 1);
    if (apex && host !== apex && host.endsWith(`.${apex}`)) return apex;
    return host;
}

export { shareLabel };

function viewerOrigin(entry: Live2DModelIndex, ctx: Origin): string {
    if (!ctx.subdomainMode) return `${ctx.protocol}//${ctx.host}`;

    const apex = apexHost(ctx.host, ctx.subdomain, ctx.apex);
    return `${ctx.protocol}//${shareLabel(entry)}.${apex}`;
}

export function buildQuery(opts: Selection): string {
    const params = new URLSearchParams();
    if (opts.model) params.set(URL_PARAM.model, shareQueryLabel(opts.model));
    if (opts.hideUI) params.set(URL_PARAM.ui, '0');

    const bare: string[] = [];
    if (opts.only) bare.push(URL_PARAM.only);
    if (opts.variant && opts.variant !== 'normal') bare.push(displayVariant(opts.variant));
    if (opts.transparent) bare.push(URL_PARAM.transparent);

    const encoded = opts.readable
        ? params.toString().replace(/\+/g, ' ')
        : params.toString();

    return [encoded, ...bare].filter(Boolean).join('&');
}

export function buildWikiLink(name: string | undefined | null, subpage = ''): string | null {
    if (!name) return null;

    const title = name
        .trim()
        .replace(/[ _]MOD3$/i, '')
        .replace(/^Gr[ _]/i, '')
        .replace(/ /g, '_');
    if (!title) return null;

    const path = subpage ? `${title}/${subpage}` : title;
    return `https://iopwiki.com/wiki/${encodeURIComponent(path).replace(/%2F/g, '/')}`;
}

export function buildPanelEmbedLink(entry: Live2DModelIndex, ctx: EmbedContext): string {
    const query = buildQuery({
        model: ctx.subdomainMode ? undefined : entry,
        variant: ctx.variant,
        transparent: ctx.transparent,
        readable: ctx.readable,
    });

    return `${viewerOrigin(entry, ctx)}/${query ? `?${query}` : ''}`;
}

export function buildPathEmbedLink(entry: Live2DModelIndex, ctx: EmbedContext): string {
    if (ctx.subdomainMode) {
        const query = buildQuery({
            only: true,
            variant: ctx.variant,
            transparent: ctx.transparent,
        });
        return `${viewerOrigin(entry, ctx)}/?${query}`;
    }

    const variant = ctx.variant && ctx.variant !== 'normal' ? displayVariant(ctx.variant) : '';
    return `${ctx.protocol}//${ctx.host}/${pathSlug(entry.code)}${variant ? `/${variant}` : ''}`;
}

export function buildShareLink(entry: Live2DModelIndex, ctx: ShareContext): string {
    const query = buildQuery({
        model: ctx.subdomainMode ? undefined : entry,
        variant: ctx.variant,
    });

    return `${viewerOrigin(entry, ctx)}/${query ? `?${query}` : ''}`;
}
