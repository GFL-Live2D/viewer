import type { ReadonlyURLSearchParams } from '$app/state';
import { internalVariant } from '#lib/modelResolve.ts';

export const URL_PARAM = {
    model: 'model',
    only: 'only',
    variant: 'variant',
    ui: 'ui',
    transparent: 'transparent',
    theme: 'theme',
    zoom: 'zoom',
    x: 'x',
    y: 'y',
    absX: 'absx',
    absY: 'absy',
    focus: 'focus',
    focusWeight: 'focusweight',
    captions: 'captions',
    volume: 'volume',
    background: 'bg',
    bgX: 'bgx',
    bgY: 'bgy',
    bgScale: 'bgscale',
    bgAuto: 'bgauto',
} as const;

export type ViewerUrlParam = (typeof URL_PARAM)[keyof typeof URL_PARAM];

const RESERVED_PARAMS = new Set<string>(Object.values(URL_PARAM));

export function isViewerUrlParam(key: string): key is ViewerUrlParam {
    return RESERVED_PARAMS.has(key);
}

export function flagEnabled(params: ReadonlyURLSearchParams, key: ViewerUrlParam): boolean {
    const value = params.get(key);
    return value !== null && value !== '0' && value.toLowerCase() !== 'false';
}

export function requestedVariant(params: ReadonlyURLSearchParams): string {
    const named = params.get(URL_PARAM.variant);
    if (named) return internalVariant(named);

    for (const [key, value] of params) {
        if (isViewerUrlParam(key)) continue;
        if (!value) return internalVariant(key);
    }

    return '';
}

export interface InitParams {
    zoom?: number;
    offsetX?: number;
    offsetY?: number;
    absX?: number;
    absY?: number;
    focus?: boolean;
    focusWeight?: number;
    captions?: boolean;
    volume?: number;
    background?: string;
    bgX?: number;
    bgY?: number;
    bgScale?: number;
    bgAuto?: boolean;
}

function numberParam(params: ReadonlyURLSearchParams, key: ViewerUrlParam): number | undefined {
    const raw = params.get(key);
    if (raw === null || raw.trim() === '') return undefined;
    const value = Number(raw);
    return Number.isFinite(value) ? value : undefined;
}

function optionalFlag(params: ReadonlyURLSearchParams, key: ViewerUrlParam): boolean | undefined {
    return params.has(key) ? flagEnabled(params, key) : undefined;
}

export const DEFAULT_VOLUME = 0.25;

export function sliderToAmplitude(percent: number): number {
    const position = Math.max(0, Math.min(100, percent)) / 100;
    return position * position;
}

export function amplitudeToSlider(amplitude: number): number {
    return Math.round(Math.sqrt(Math.max(0, Math.min(1, amplitude))) * 100);
}

function volumeParam(params: ReadonlyURLSearchParams): number | undefined {
    const value = numberParam(params, URL_PARAM.volume);
    if (value === undefined) return undefined;
    return sliderToAmplitude(value > 1 ? value : value * 100);
}

export function readInitParams(params: ReadonlyURLSearchParams): InitParams {
    return {
        zoom: numberParam(params, URL_PARAM.zoom),
        offsetX: numberParam(params, URL_PARAM.x),
        offsetY: numberParam(params, URL_PARAM.y),
        absX: numberParam(params, URL_PARAM.absX),
        absY: numberParam(params, URL_PARAM.absY),
        focus: optionalFlag(params, URL_PARAM.focus),
        focusWeight: numberParam(params, URL_PARAM.focusWeight),
        captions: optionalFlag(params, URL_PARAM.captions),
        volume: volumeParam(params),
        background: params.get(URL_PARAM.background) ?? undefined,
        bgX: numberParam(params, URL_PARAM.bgX),
        bgY: numberParam(params, URL_PARAM.bgY),
        bgScale: numberParam(params, URL_PARAM.bgScale),
        bgAuto: optionalFlag(params, URL_PARAM.bgAuto),
    };
}
