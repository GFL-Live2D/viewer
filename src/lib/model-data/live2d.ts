import index from '#lib/data/index.json';
import { resolveModel } from '#lib/modelResolve.ts';
import type { Live2DCharacterEntry } from '#lib/live2d/types.ts';
export type { MotionData, VoiceData } from '#lib/live2d/types.ts';

export interface Live2DModelIndex extends Live2DCharacterEntry {
    id: string;
    gunName: string;
    costumeName?: string;
    variants: string[];
}

const models: Live2DModelIndex[] = index.models;
const aliases: Record<string, string> = index.aliases;
const variantsByDirectory = new Map(models.map((model) => [model.directory, model.variants]));

export async function getGunModelIndex(): Promise<Live2DModelIndex[]> {
    return models;
}

export async function getAliases(): Promise<Record<string, string>> {
    return aliases;
}

export async function getGunModelVariants(directory: string): Promise<string[]> {
    return variantsByDirectory.get(directory) ?? [];
}

export async function findModelByName(name: string): Promise<Live2DModelIndex | null> {
    return resolveModel(models, name, aliases);
}
