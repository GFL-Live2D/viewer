import { getGunModelIndex, getAliases, getGunModelVariants } from '#lib/model-data/live2d.ts';
import type { Live2DModelIndex, MotionData, VoiceData } from '#lib/model-data/live2d.ts';
import { env, PUBLIC_MIRROR_URL } from '#lib/publicEnv.ts';
import { building } from '$app/env';

const STATIC_BUILD = import.meta.env.VITE_BUILD_TARGET === 'static';
const SELF_HOSTED_ASSETS = import.meta.env.VITE_SELF_HOSTED_ASSETS === true;

function assetBaseUrl(): string {
    if (env.PUBLIC_CDN_URL) return env.PUBLIC_CDN_URL;
    return STATIC_BUILD ? PUBLIC_MIRROR_URL : '/assets';
}

function assetsConfigured(): boolean {
    if (building && !STATIC_BUILD) return true;
    return Boolean(env.PUBLIC_CDN_URL) || STATIC_BUILD || SELF_HOSTED_ASSETS;
}

export async function loadGunData() {
    if (!assetsConfigured()) return { assetsMissing: true as const };

    const [models, aliases] = await Promise.all([getGunModelIndex(), getAliases()]);

    const modelSearchTerms: Record<string, string> = {};
    for (const model of models) {
        const gunName = (model.gunName || '').toLowerCase();
        const code = model.code.toLowerCase();
        const baseCode = code.replace(/_\d+$/, '');

        const associatedAliases = Object.entries(aliases)
            .filter(([_, target]) => {
                const t = target.toLowerCase();
                return t === gunName || t === code || t === baseCode;
            })
            .map(([alias]) => alias);

        modelSearchTerms[model.id] = associatedAliases.join(' ');
    }

    const variantsByModel: Record<string, string[]> = {};
    const variantPromises = models.map(async (model) => {
        variantsByModel[model.directory] = await getGunModelVariants(model.directory);
    });
    await Promise.all(variantPromises);

    return {
        assetsMissing: false as const,
        models,
        aliases,
        modelSearchTerms,
        variantsByModel,
        assetBaseUrl: assetBaseUrl(),
    };
}

interface VariantData {
    entry: {
        id: number;
        code: string;
        directory: string;
        motions: number[];
        gunName?: string;
        costumeName?: string;
        aliases?: string[];
        renderOverride?: { x?: number; y?: number; scale?: number; origin?: boolean };
        censorParts?: string[];
    };
    variant: string;
    motionData: Record<number, MotionData>;
    voiceData: Record<number, VoiceData>;
}

export async function loadSingleModelData(model: Live2DModelIndex, fetcher: typeof fetch = fetch) {
    if (!assetsConfigured()) return { assetsMissing: true as const };

    const baseUrl = assetBaseUrl();
    const variants = await getGunModelVariants(model.directory);

    const motionData: Record<string, Record<number, MotionData>> = {};
    const voiceData: Record<string, Record<number, VoiceData>> = {};

    await Promise.all(
        variants.map(async (variant) => {
            const url = `${baseUrl}/models/${model.directory}/${variant}/${model.directory}.data.json`;
            const res = await fetcher(url);
            if (!res.ok) throw new Error(`No data file for ${model.directory}/${variant}`);
            const payload = (await res.json()) as VariantData;
            motionData[variant] = payload.motionData;
            voiceData[variant] = payload.voiceData;
        }),
    );

    return {
        assetsMissing: false as const,
        model,
        variants,
        motionData,
        voiceData,
        assetBaseUrl: baseUrl,
    };
}
