import { Live2DModel } from 'untitled-pixi-live2d-engine';
import { VoiceCache } from './voiceCache';
import { Live2DAvailableParameter, Live2DFitDisplacement, Live2DLayerSnapshot, Live2DLoadRequest, Live2DModelPlacement, Live2DMotionVariant, Live2DParameterState, Live2DPartState, Live2DUnmappedVoiceline, Live2DZoomOptions } from './types';
import * as PIXI from 'pixi.js';
export declare enum ModelLoadingState {
    IDLE = "idle",
    LOADING = "loading",
    READY = "ready",
    ERROR = "error"
}
export interface Live2DLayerState {
    loading: ModelLoadingState;
    hasModel: boolean;
    loadingStep: string | null;
    error: string | null;
    caption: string | null;
    motionProgress: number;
    showProgressBar: boolean;
    isMotionPlaying: boolean;
    motionGroups: string[];
    currentMotionGroup: string | null;
    currentMotionIndex: number;
    scaleMultiplier: number;
    groupAudioState: Record<string, boolean>;
    parameters: Live2DParameterState[];
    parts: Live2DPartState[];
    overriddenParams: number[];
    isFrozen: boolean;
    motionsPaused: boolean;
    forceLipSync: boolean;
}
export interface Live2DSharedState {
    focusWeight: number;
    volume: number;
    muted: boolean;
    showHitboxDebug: boolean;
    isMoveMode: boolean;
    isAlwaysFocus: boolean;
    highlightHoveredPart: boolean;
    followParameterValues: boolean;
    renderCaptionsOnCanvas: boolean;
    useCustomInitialPositioning: boolean;
}
/**
 * What a layer needs from its controller
 */
export interface Live2DLayerHost {
    readonly app: PIXI.Application;
    readonly ready: Promise<unknown>;
    readonly shared: Live2DSharedState;
    readonly voices: VoiceCache;
    readonly hitboxesVisible: boolean;
    getCanvasSize(): {
        width: number;
        height: number;
    };
    getVolume(): number;
}
/**
 * One model on the canvas with its own playback and placement and edits
 */
export declare class Live2DLayer {
    readonly id: string;
    readonly container: PIXI.Container<PIXI.ContainerChild>;
    model: Live2DModel | undefined;
    label: string;
    state: Live2DLayerState;
    private host;
    private isVisible;
    private destroyed;
    private loadId;
    private lastRequest;
    private motionMap;
    private voiceMap;
    private normalVoiceMap;
    private fileToMotionId;
    private motionDurations;
    private motionGroups;
    private characterCode;
    private variant;
    private renderOverride;
    private assetBaseUrl;
    private highlightedPartId;
    private paramOverrides;
    private partOverrides;
    private applyOverrides?;
    private frozenEffects?;
    private originalIdleGroup;
    private hitboxFrames?;
    private baseScale;
    private zoomSpring;
    private directZoom;
    private fitOrigin;
    private fitDisplacement;
    private playId;
    private motionStartTime;
    private motionDuration;
    private currentAudio;
    private audioProgressInterval;
    private audioPlayPending;
    private voiceOwner;
    constructor(host: Live2DLayerHost, id: string);
    get visible(): boolean;
    get request(): Live2DLoadRequest | null;
    private get internal();
    /**
     * Load a model and swap it in once it is ready
     */
    load(request: Live2DLoadRequest): Promise<boolean>;
    reload(): Promise<boolean>;
    /**
     * Discard the result of any load in progress
     */
    cancelLoad(): void;
    private swapModel;
    private assertLayoutScale;
    private assertMetadata;
    private prepareMotions;
    private indexMotions;
    private setupInteraction;
    tick(deltaTime: number): void;
    setVisible(visible: boolean): void;
    /**
     * Show and update the model only while the layer is visible. `autoUpdate` must be assigned only on change: the engine
     * adds another ticker listener each time it is set to true, which doubles motion speed
     */
    private applyVisibility;
    hitTest(x: number, y: number): boolean;
    containsPoint(x: number, y: number): boolean;
    /**
     * Turn the gaze towards a point on the canvas
     */
    focusAt(x: number, y: number): void;
    resetFocus(): void;
    private isIdleOnly;
    private getDefinitions;
    private findGroupsForHitArea;
    private handleHit;
    private findMotionId;
    private findMotionMetadata;
    private getAudioUrl;
    private loadAudio;
    private getFallbackAudioUrl;
    private preloadVoiceLines;
    private updateGroupAudioState;
    private stopAudio;
    private resetPlaybackState;
    /**
     * Stop the current voice and cancel any playback still starting
     */
    private cancelPlayback;
    playAudioOnly(motionId: number): Promise<void>;
    private playVoiceAfter;
    private startMotion;
    private shouldBorrowNormalVoice;
    getUnmappedVoicelines(): Live2DUnmappedVoiceline[];
    getMotionGroups(): string[];
    getMotionCountForGroup(groupName: string): number;
    getMotionVariants(groupName: string): Live2DMotionVariant[];
    private getMotionLabel;
    private getMotionDuration;
    playMotionGroup(groupName: string, index?: number): Promise<void>;
    setForceLipSync(enabled: boolean): void;
    /**
     * Stop motions along with their voice and caption
     */
    stopAllMotions(): void;
    pauseMotions(): void;
    resumeMotions(): void;
    applyVolume(): void;
    private applyModelScale;
    setZoom(multiplier: number, options?: Live2DZoomOptions): void;
    zoomAtPoint(multiplier: number, x: number, y: number): void;
    getCurrentZoom(): number;
    resetZoom(): void;
    applyPlacement(placement: Live2DModelPlacement): void;
    fitModelToScreen(displacement?: Live2DFitDisplacement): void;
    /**
     * Fit the model to a resized canvas without losing where it was moved to
     */
    refit(): void;
    private getPlacement;
    private restorePlacement;
    /**
     * Capture placement and manual edits to apply to another layer
     */
    getSnapshot(): Live2DLayerSnapshot;
    applySnapshot(snapshot: Live2DLayerSnapshot): void;
    toggleHitboxes(enable: boolean): void;
    private drawHitboxes;
    getAvailableParameters(): Live2DAvailableParameter[];
    setParameterValue(paramName: string, value: number): void;
    private ensureOverrideHook;
    private removeOverrideHook;
    /**
     * Release one parameter back to animation control
     */
    releaseParameter(index: number): void;
    releaseAllParameters(): void;
    /**
     * Hold the pose still while manual parameter edits keep drawing
     */
    setFrozen(frozen: boolean): void;
    /**
     * Refresh parameter state from the model without losing manual values
     */
    refreshParametersState(): void;
    refreshPartsState(): Live2DPartState[];
    setPartOpacity(id: string, opacity: number): void;
    resetPartOpacities(): void;
    highlightPart(id: string | null): void;
    private teardownModel;
    destroy(): void;
}
