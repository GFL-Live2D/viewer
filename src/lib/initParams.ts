import { findBackground, isBackgroundId } from '#lib/backgrounds.ts';
import type { Live2DBackgroundFrame, Live2DBackgroundPlacement } from '#lib/live2d/types.ts';
import type { InitParams } from '#lib/urlSchema.ts';

export type { InitParams } from '#lib/urlSchema.ts';

interface BackgroundTarget {
    setBackground: (url: string | null, options?: { frame?: Live2DBackgroundFrame }) => unknown;
    setBackgroundPlacement: (placement: Live2DBackgroundPlacement) => void;
}

export function applyInitState(
    controller: BackgroundTarget & {
        state: { renderCaptionsOnCanvas: boolean; focusWeight: number };
        setAlwaysFocus: (enabled: boolean) => void;
        setVolume: (volume: number) => void;
    },
    init: InitParams,
    options?: { background?: boolean },
): void {
    if (init.focus !== undefined) controller.setAlwaysFocus(init.focus);
    if (init.focusWeight !== undefined) controller.state.focusWeight = init.focusWeight;
    if (init.captions !== undefined) controller.state.renderCaptionsOnCanvas = init.captions;
    if (init.volume !== undefined) controller.setVolume(init.volume);
    if (init.background && options?.background !== false) {
        void applyBackground(controller, init.background, init);
    }
}

async function applyBackground(controller: BackgroundTarget, background: string, init: InitParams): Promise<void> {
    const placement = { x: init.bgX, y: init.bgY, scale: init.bgScale, auto: init.bgAuto };
    if (!isBackgroundId(background)) {
        controller.setBackgroundPlacement({ ...placement, cover: false });
        controller.setBackground(background);
        return;
    }

    try {
        const { url, frame } = await findBackground(background);
        controller.setBackgroundPlacement({ ...placement, cover: true });
        controller.setBackground(url, { frame });
    } catch (err) {
        console.warn(`[gfl] Background failed to load: ${background}`, err);
    }
}

export function hasPlacement(init: InitParams): boolean {
    return (
        init.zoom !== undefined ||
        init.offsetX !== undefined ||
        init.offsetY !== undefined ||
        init.absX !== undefined ||
        init.absY !== undefined
    );
}
