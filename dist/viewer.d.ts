import { Live2DModel } from 'untitled-pixi-live2d-engine';
import { Live2DLayer, Live2DLayerState, Live2DSharedState } from './Live2DLayer.svelte';
import { Live2DAddLayerOptions, Live2DAvailableParameter, Live2DBackgroundFrame, Live2DBackgroundPlacement, Live2DCharacterEntry, Live2DFitDisplacement, Live2DModelPlacement, Live2DMotionVariant, Live2DPartState, Live2DUnmappedVoiceline, Live2DZoomOptions, MotionDataMap, VoiceDataMap } from './types';
import * as PIXI from 'pixi.js';
export { Live2DLayer, ModelLoadingState } from './Live2DLayer.svelte';
export type { Live2DLayerState, Live2DSharedState } from './Live2DLayer.svelte';
export type { Live2DAddLayerOptions, Live2DAvailableParameter, Live2DBackgroundFrame, Live2DBackgroundPlacement, Live2DCharacterEntry, Live2DFitDisplacement, Live2DLayerSnapshot, Live2DLoadRequest, Live2DModelPayload, Live2DModelPlacement, Live2DMotionVariant, Live2DParameterState, Live2DPartState, Live2DRenderOverride, Live2DUnmappedVoiceline, Live2DZoomOptions, MotionData, MotionDataMap, VoiceData, VoiceDataMap, } from './types';
export declare const ZOOM_MIN = -20;
export declare const ZOOM_MAX = 20;
export type Live2DState = Live2DLayerState & Live2DSharedState;
/**
 * Renders layered models on one canvas and controls the active one
 */
export declare class Live2DController {
    app: PIXI.Application;
    readonly state: Live2DState;
    /**
     * Called when a gesture on the canvas makes another layer active
     */
    onLayerSelected: ((id: string) => void) | null;
    private canvas;
    private modelRoot;
    private voices;
    private host;
    private layerStack;
    private activeLayer;
    private nextLayerNumber;
    private hitboxesVisible;
    private shared;
    private bgSprite;
    private bgSize;
    private bgUrl;
    private GifSource;
    private captionText;
    private captionInsets;
    private isCanvasCaptionSuppressed;
    private isDragging;
    private isForcedDrag;
    private dragStart;
    private modelStart;
    private resizeObserver;
    private resizeFrame;
    private autoFitOnResize;
    private pressedPointers;
    private pendingTap;
    private gestureManager;
    private isPinching;
    private pinchZoomEnabled;
    private pinchMoveEnabled;
    private initialized;
    private disposed;
    private initPromise;
    constructor(canvas: HTMLCanvasElement, options?: {
        initialLayerId?: string;
    });
    private configureCubism;
    private initPixi;
    private tick;
    /**
     * Join the captions of all speaking layers
     */
    private getCanvasCaption;
    /**
     * Layers from back to front
     */
    get layers(): readonly Live2DLayer[];
    get active(): Live2DLayer;
    get model(): Live2DModel | undefined;
    getLayer(id: string): Live2DLayer | undefined;
    private createLayer;
    private setLayerStack;
    addLayer({ id, index, activate }?: Live2DAddLayerOptions): Live2DLayer;
    duplicateLayer(id: string, options?: {
        id?: string;
        activate?: boolean;
    }): Promise<Live2DLayer | null>;
    removeLayer(id: string): boolean;
    moveLayer(id: string, index: number): void;
    /**
     * Restack layers to match ids listed from back to front
     */
    setLayerOrder(ids: string[]): void;
    setActiveLayer(id: string): void;
    setLayerVisible(id: string, visible: boolean): void;
    private toCanvasPoint;
    /**
     * Find the layer to select at a canvas point
     */
    private pickLayer;
    private selectLayerAt;
    private tapAt;
    private handleCanvasPointerDown;
    private handleGlobalPointerUp;
    private handleGlobalPointerCancel;
    private handleGlobalPointerMove;
    private handleGlobalTouchMove;
    private focusAt;
    private setupGestureManager;
    private getCanvasSize;
    private handleCanvasResize;
    setAutoFitOnResize(enabled: boolean): void;
    private updateCaptionLayout;
    setCaptionInsets(left: number, right: number, bottom?: number): void;
    /**
     * Leave the active layer's caption off the canvas
     */
    setCanvasCaptionSuppressed(suppressed: boolean): void;
    loadCharacter(entry: Live2DCharacterEntry, variant?: string, motionData?: MotionDataMap, voiceData?: VoiceDataMap, shouldResetZoom?: boolean, assetBaseUrl?: string, normalVoiceData?: VoiceDataMap): Promise<boolean>;
    private bgTransform;
    private bgRequest;
    private isBgLoading;
    private bgUnload;
    private bgAutoFit;
    private bgCover;
    private bgPlaced;
    private bgPlacement;
    /**
     * Show an image or video or Cubism model behind the models.
     * Blob URLs of videos need `video` set because they have no file extension
     */
    setBackground(url: string | null, options?: {
        frame?: Live2DBackgroundFrame;
        video?: boolean;
    }): Promise<boolean>;
    /**
     * Remove the background and unload its image unless `nextUrl` reuses it
     */
    private removeBackground;
    private loadImageBackground;
    private loadVideoBackground;
    private cropTexture;
    updateBackground(x: number, y: number, scale: number): void;
    setBackgroundPlacement(placement: Live2DBackgroundPlacement): void;
    private placeBackground;
    private fitScale;
    private applyBackgroundTransform;
    setPinchZoomEnabled(enabled: boolean): void;
    setPinchMoveEnabled(enabled: boolean): void;
    /**
     * Begin dragging the active model or the one under the pointer when forced
     */
    startDrag(x: number, y: number, force?: boolean): void;
    handleDrag(x: number, y: number): void;
    endDrag(): void;
    get isCurrentlyDragging(): boolean;
    setMoveMode(enabled: boolean): void;
    toggleHitboxDebug(enable: boolean): Promise<void>;
    setFollowParameters(enabled: boolean): void;
    setFocusWeight(weight: number): void;
    getVolume(): number;
    setVolume(volume: number): void;
    setMuted(muted: boolean): void;
    setAlwaysFocus(enabled: boolean): void;
    private removeFocusListeners;
    getMotionGroups(): string[];
    getMotionCountForGroup(groupName: string): number;
    getMotionVariants(groupName: string): Live2DMotionVariant[];
    playMotionGroup(groupName: string, index?: number): Promise<void>;
    stopAllMotions(): void;
    pauseMotions(): void;
    resumeMotions(): void;
    playAudioOnly(motionId: number): Promise<void>;
    getUnmappedVoicelines(): Live2DUnmappedVoiceline[];
    setForceLipSync(enabled: boolean): void;
    fitModelToScreen(displacement?: Live2DFitDisplacement): void;
    applyPlacement(placement: Live2DModelPlacement): void;
    setZoom(multiplier: number, options?: Live2DZoomOptions): void;
    zoomAtPoint(multiplier: number, x: number, y: number): void;
    getCurrentZoom(): number;
    resetZoom(): void;
    getAvailableParameters(): Live2DAvailableParameter[];
    refreshParametersState(): void;
    setParameterValue(paramName: string, value: number): void;
    releaseParameter(index: number): void;
    releaseAllParameters(): void;
    setFrozen(frozen: boolean): void;
    refreshPartsState(): Live2DPartState[];
    setPartOpacity(id: string, opacity: number): void;
    resetPartOpacities(): void;
    highlightPart(id: string | null): void;
    clearPartHighlight(): void;
    private destroyApp;
    cleanup(): void;
}
