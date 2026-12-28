export interface Live2DRenderOverride {
    x?: number;
    y?: number;
    scale?: number;
    origin?: boolean;
}
export interface Live2DCharacterEntry {
    id: string | number;
    code: string;
    directory: string;
    motions?: number[];
    renderOverride?: Live2DRenderOverride;
}
export interface MotionData {
    id: number;
    motion_name: string;
    probability: number;
    touch_area: string;
    delay: number;
    is_hurt: number;
}
export interface VoiceData {
    char_code: string;
    voice_key: string;
    caption: string;
}
export type MotionDataMap = Record<number, MotionData>;
export type VoiceDataMap = Record<number, VoiceData>;
export interface Live2DModelPayload {
    entry: Live2DCharacterEntry;
    variant: string;
    motionData: MotionDataMap;
    voiceData: VoiceDataMap;
}
export interface Live2DMotionVariant {
    index: number;
    label: string;
}
export interface Live2DUnmappedVoiceline {
    motionId: number;
    voice_key: string;
    caption: string;
}
export interface Live2DParameterState {
    index: number;
    name: string;
    value: number;
    min: number;
    max: number;
    missing: boolean;
}
export interface Live2DAvailableParameter {
    index: number;
    name: string;
    value: number;
    min: number;
    max: number;
    default: number;
    missing?: boolean;
}
export interface Live2DPartState {
    id: string;
    index: number;
    opacity: number;
}
export interface Live2DBackgroundPlacement {
    x?: number;
    y?: number;
    scale?: number;
    auto?: boolean;
    cover?: boolean;
}
/** Part of a background to show as fractions of its full width and height */
export interface Live2DBackgroundFrame {
    x: number;
    y: number;
    width: number;
    height: number;
}
export interface Live2DModelPlacement {
    zoom?: number;
    offsetX?: number;
    offsetY?: number;
    absX?: number;
    absY?: number;
}
export interface Live2DFitDisplacement {
    x?: number;
    y?: number;
}
export interface Live2DZoomOptions {
    hard?: boolean;
}
export interface Live2DLoadRequest {
    entry: Live2DCharacterEntry;
    variant?: string;
    motionData?: MotionDataMap;
    voiceData?: VoiceDataMap;
    normalVoiceData?: VoiceDataMap;
    assetBaseUrl?: string;
    resetZoom?: boolean;
    keepPlacement?: boolean;
    displacement?: Live2DFitDisplacement;
}
export interface Live2DLayerSnapshot {
    offsetX: number;
    offsetY: number;
    zoom: number;
    displacement?: Live2DFitDisplacement;
    parameters: {
        name: string;
        value: number;
    }[];
    parts: {
        id: string;
        opacity: number;
    }[];
}
export interface Live2DAddLayerOptions {
    id?: string;
    index?: number;
    activate?: boolean;
}
