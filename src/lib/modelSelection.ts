import type { Live2DModelIndex } from '#lib/model-data/live2d.ts';
import { buildShareLink } from '#lib/shareLinks.ts';
import { env } from '#lib/publicEnv.ts';

export { displayVariant, internalVariant } from '#lib/modelResolve.ts';

export function otherVariantOf(
    entry: Live2DModelIndex | null,
    currentVariant: string,
    variantsByModel: Record<string, string[]>,
): string | undefined {
    if (!entry) return undefined;
    return (variantsByModel[entry.directory] ?? []).find((v) => v !== currentVariant);
}

export interface CopyLinkOptions {
    subdomainMode: boolean;
    subdomain: string;
    variant: string;
}

export async function copyShareLink(entry: Live2DModelIndex | null, opts: CopyLinkOptions): Promise<boolean> {
    if (!entry) return false;

    const link = buildShareLink(entry, {
        protocol: window.location.protocol,
        host: window.location.host,
        apex: env.PUBLIC_DOMAIN ?? '',
        ...opts,
    });

    try {
        await navigator.clipboard.writeText(link);
        return true;
    } catch (err) {
        console.error('[gfl] Failed to copy link:', err);
        return false;
    }
}
