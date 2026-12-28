import type { Live2DBackgroundFrame } from '#lib/live2d/types.ts';
import { assetBaseUrl } from '#lib/publicEnv.ts';

type BackgroundType = 'image' | 'live2d' | 'video';

interface BackgroundEntry {
    id: number | string;
    name?: string;
    file: string;
    group: string;
    type: BackgroundType;
    width?: number;
    height?: number;
    frame?: Live2DBackgroundFrame;
}

export interface BackgroundPreset {
    id: string;
    name: string;
    group: string;
    url: string;
    thumbnail: string;
    frame: Live2DBackgroundFrame;
    size: { width: number; height: number };
}

const SCENE_FILES: Record<BackgroundType, string> = {
    image: 'scene.webp',
    live2d: 'scene.model3.json',
    video: 'scene.mp4',
};

const STILL_SIZE = 1024;

const FULL_FRAME: Live2DBackgroundFrame = { x: 0, y: 0, width: 1, height: 1 };

/** Default frame that hides the edges of a tilting background */
const TILT_FRAME: Live2DBackgroundFrame = { x: 0.03, y: 0.03, width: 0.94, height: 0.94 };

function toPreset(root: string, { id, name, file, group, type, width, height, frame }: BackgroundEntry): BackgroundPreset {
    return {
        id: String(id),
        name: name ?? file,
        group,
        url: `${root}/${id}/${SCENE_FILES[type]}`,
        thumbnail: `${root}/${id}/thumb.webp`,
        frame: frame ?? (type === 'live2d' ? TILT_FRAME : FULL_FRAME),
        size: { width: width ?? STILL_SIZE, height: height ?? STILL_SIZE },
    };
}

async function fetchBackgrounds(): Promise<BackgroundPreset[]> {
    const root = `${assetBaseUrl()}/backgrounds`;
    const response = await fetch(`${root}/backgrounds.json`);
    if (!response.ok) throw new Error(`Background list returned ${response.status}`);
    const entries = (await response.json()) as BackgroundEntry[];
    return entries.filter(({ type }) => type in SCENE_FILES).map((entry) => toPreset(root, entry));
}

let list: Promise<BackgroundPreset[]> | undefined;

export function loadBackgrounds(): Promise<BackgroundPreset[]> {
    if (!list) {
        list = fetchBackgrounds();
        list.catch(() => (list = undefined));
    }
    return list;
}

/** Whether a background is given by id instead of by URL */
export function isBackgroundId(value: string): boolean {
    return /^[\w-]+$/.test(value);
}

export async function findBackground(id: string): Promise<BackgroundPreset> {
    const preset = (await loadBackgrounds()).find((background) => background.id === id.toLowerCase());
    if (!preset) throw new Error(`No background has the id "${id}"`);
    return preset;
}
