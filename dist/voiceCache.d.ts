/**
 * Shares voice clips between layers until the last owner releases them
 */
export declare class VoiceCache {
    private entries;
    load(owner: object, url: string, fallbackUrl?: string): Promise<string>;
    release(owner: object): void;
}
