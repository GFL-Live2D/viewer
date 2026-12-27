import type { InitParams } from '$lib/urlSchema';

export type { InitParams } from '$lib/urlSchema';

export function applyInitState(
    controller: {
        state: { renderCaptionsOnCanvas: boolean; focusWeight: number };
        setAlwaysFocus: (enabled: boolean) => void;
        setVolume: (volume: number) => void;
        setBackground: (url: string | null) => void;
        setBackgroundPlacement: (placement: {
            x?: number;
            y?: number;
            scale?: number;
            auto?: boolean;
        }) => void;
    },
    init: InitParams,
    options?: { background?: boolean },
): void {
    if (init.focus !== undefined) controller.setAlwaysFocus(init.focus);
    if (init.focusWeight !== undefined) controller.state.focusWeight = init.focusWeight;
    if (init.captions !== undefined) controller.state.renderCaptionsOnCanvas = init.captions;
    if (init.volume !== undefined) controller.setVolume(init.volume);
    if (init.background && options?.background !== false) {
        controller.setBackgroundPlacement({
            x: init.bgX,
            y: init.bgY,
            scale: init.bgScale,
            auto: init.bgAuto,
        });
        controller.setBackground(init.background);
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
