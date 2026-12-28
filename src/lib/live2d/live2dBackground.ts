import * as PIXI from 'pixi.js';
import type { Live2DModel } from 'untitled-pixi-live2d-engine';
import type { Live2DBackgroundFrame } from './types';

const TILT_LIMIT = 15;
const TILT_EASE_MS = 250;
const TILT_X = 'parambganglex';
const TILT_Y = 'parambgangley';

export interface LoadedBackground {
    node: PIXI.Container;
    width: number;
    height: number;
}

export function isLive2DBackground(url: string): boolean {
    return /\.model3\.json(?:[?#]|$)/i.test(url);
}

/**
 * Load a Cubism model as a background centred on a frame of its canvas
 */
export async function loadLive2DBackground(url: string, frame: Live2DBackgroundFrame): Promise<LoadedBackground> {
    const { Live2DModel } = await import('untitled-pixi-live2d-engine/cubism');

    const absoluteUrl = new URL(url, window.location.href).href;
    const response = await fetch(absoluteUrl);
    if (!response.ok) throw new Error(`Background model returned ${response.status}`);
    const settings = await response.json();
    const references = normaliseReferences(settings.FileReferences);
    const releaseMotions = await repairIdleMotions(references, absoluteUrl);

    const model = (await Live2DModel.from(
        { ...settings, url: absoluteUrl, FileReferences: references },
        { autoHitTest: false, autoFocus: false },
    )) as unknown as Live2DModel;

    const { width, height } = model.internalModel;
    model.position.set(-(frame.x + frame.width / 2) * width, -(frame.y + frame.height / 2) * height);

    const node = new PIXI.Container();
    node.eventMode = 'none';
    node.addChild(model);

    const stopTilt = followPointer(model);
    node.once('destroyed', () => {
        stopTilt();
        releaseMotions();
    });

    return { node, width: width * frame.width, height: height * frame.height };
}

/**
 * Rename the unnamed motion group to Idle and drop null physics
 */
function normaliseReferences(references: any) {
    const { '': unnamed, ...named } = references.Motions ?? {};
    return {
        ...references,
        Physics: references.Physics ?? undefined,
        Motions: unnamed?.length && !named.Idle ? { ...named, Idle: unnamed } : named,
    };
}

/**
 * Swap idle motions for copies with recounted totals and return a function that frees them
 */
async function repairIdleMotions(references: any, baseUrl: string): Promise<() => void> {
    const objectUrls: string[] = [];
    const idle: { File: string }[] = references.Motions.Idle ?? [];

    references.Motions.Idle = await Promise.all(
        idle.map(async (definition) => {
            const response = await fetch(new URL(definition.File, baseUrl)).catch(() => null);
            if (!response?.ok) return definition;

            const motion = await response.json();
            Object.assign(motion.Meta, countMotionData(motion));
            const url = URL.createObjectURL(new Blob([JSON.stringify(motion)], { type: 'application/json' }));
            objectUrls.push(url);
            return { ...definition, File: url };
        }),
    );

    return () => objectUrls.forEach((url) => URL.revokeObjectURL(url));
}

function countMotionData(motion: { Curves: { Segments: number[] }[]; UserData?: unknown[] }) {
    let segments = 0;
    let points = 0;
    for (const { Segments: data } of motion.Curves) {
        points += 1;
        for (let i = 2; i < data.length; ) {
            const isBezier = data[i] === 1;
            i += isBezier ? 7 : 3;
            points += isBezier ? 3 : 1;
            segments += 1;
        }
    }
    return {
        CurveCount: motion.Curves.length,
        TotalSegmentCount: segments,
        TotalPointCount: points,
        UserDataCount: motion.UserData?.length ?? 0,
    };
}

/**
 * Tilt the model towards the pointer and return a cleanup function
 */
function followPointer(model: Live2DModel): () => void {
    const coreModel = (model.internalModel as any).coreModel;
    const ids = Array.from(coreModel.getModel().parameters.ids as string[], (id) => id.toLowerCase());
    const indexX = ids.indexOf(TILT_X);
    const indexY = ids.indexOf(TILT_Y);
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || (indexX < 0 && indexY < 0)) return () => {};

    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let lastUpdate = performance.now();

    const onPointerMove = (event: PointerEvent) => {
        target.x = ((event.clientX / window.innerWidth) * 2 - 1) * TILT_LIMIT;
        target.y = (1 - (event.clientY / window.innerHeight) * 2) * TILT_LIMIT;
    };
    const applyTilt = () => {
        const now = performance.now();
        const ease = 1 - Math.exp(-(now - lastUpdate) / TILT_EASE_MS);
        lastUpdate = now;
        current.x += (target.x - current.x) * ease;
        current.y += (target.y - current.y) * ease;
        if (indexX >= 0) coreModel.setParameterValueByIndex(indexX, current.x);
        if (indexY >= 0) coreModel.setParameterValueByIndex(indexY, current.y);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    model.internalModel.on('beforeModelUpdate', applyTilt);
    return () => window.removeEventListener('pointermove', onPointerMove);
}
