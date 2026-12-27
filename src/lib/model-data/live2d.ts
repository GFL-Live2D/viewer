import live2dData from '#lib/data/live2d.json';
import namesData from '#lib/data/names.json';
import aliasesData from '#lib/data/aliases.json';
import variantsData from '#lib/data/variants.json';
import costumesData from '#lib/data/costumes.json';
import nameOverrides from '#lib/data/name-overrides.json';
import { resolveModel } from '#lib/modelResolve.ts';
import type { Live2DCharacterEntry } from '#lib/live2d/types.ts';
export type { MotionData, VoiceData } from '#lib/live2d/types.ts';

export interface Live2DModelIndex extends Live2DCharacterEntry {
    id: string;
    gunName?: string;
    costumeName?: string;
}

function applyNameOverride(name: string): string {
    return (nameOverrides as Record<string, string>)[name] ?? name;
}

export async function getGunModelIndex(): Promise<Live2DModelIndex[]> {
    const gunNames = namesData as Record<string, { en_name: string; code: string }>;
    const costumes = costumesData as Record<string, string>;

    return live2dData.map((entry) => {
        const fitGun = entry.fit_gun;
        let gunInfo = fitGun && gunNames[fitGun] ? gunNames[fitGun] : null;
        if (!gunInfo && fitGun) {
            const baseId = String(Number(String(fitGun).replace(/^2/, '')));
            gunInfo = gunNames[baseId] ?? null;
        }

        let costumeName = costumes[entry.directory.toLowerCase()];
        if (!costumeName) {
            costumeName = costumes[entry.code.toLowerCase()];
        }
        if (!costumeName) {
            const withoutMod = entry.code.toLowerCase().replace(/mod(?=_\d)/i, '');
            if (withoutMod !== entry.code.toLowerCase()) {
                costumeName = costumes[withoutMod];
            }
        }

        const rawName = applyNameOverride(gunInfo?.en_name ?? '');
        const name = rawName + (/Mod$|Mod_\d+$/i.test(entry.code) ? ' MOD3' : '');

        return {
            id: `${entry.code}_${entry.id}`,
            code: entry.code,
            directory: entry.directory,
            motions: entry.motions,
            gunName: name,
            costumeName: costumeName ? applyNameOverride(costumeName) : undefined,
        };
    });
}

export async function getAliases(): Promise<Record<string, string>> {
    return aliasesData;
}

export async function getGunModelVariants(modelId: string): Promise<string[]> {
    const variants = (variantsData as Record<string, string[]>)[modelId];
    return variants || [];
}

export async function findModelByName(name: string): Promise<Live2DModelIndex | null> {
    const [models, aliases] = await Promise.all([getGunModelIndex(), getAliases()]);
    return resolveModel(models, name, aliases);
}
