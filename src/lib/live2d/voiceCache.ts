interface VoiceCacheEntry {
    blobUrl: Promise<string>;
    owners: Set<object>;
}

async function fetchBlobUrl(url: string): Promise<string> {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Failed to fetch audio: ${response.statusText}`);
    return URL.createObjectURL(await response.blob());
}

/**
 * Shares voice clips between layers until the last owner releases them
 */
export class VoiceCache {
    private entries = new Map<string, VoiceCacheEntry>();

    load(owner: object, url: string, fallbackUrl?: string): Promise<string> {
        const cached = this.entries.get(url);
        if (cached) {
            cached.owners.add(owner);
            return cached.blobUrl;
        }

        const blobUrl = fetchBlobUrl(url).catch((err) => {
            if (!fallbackUrl || fallbackUrl === url) throw err;
            return fetchBlobUrl(fallbackUrl);
        });
        const entry: VoiceCacheEntry = { blobUrl, owners: new Set([owner]) };
        this.entries.set(url, entry);
        blobUrl.catch(() => {
            if (this.entries.get(url) === entry) this.entries.delete(url);
        });
        return blobUrl;
    }

    release(owner: object) {
        for (const [url, entry] of this.entries) {
            if (!entry.owners.delete(owner) || entry.owners.size > 0) continue;
            this.entries.delete(url);
            entry.blobUrl.then((blobUrl) => URL.revokeObjectURL(blobUrl)).catch(() => {});
        }
    }
}
