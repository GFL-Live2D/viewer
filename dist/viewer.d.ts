import { Live2DModel } from 'untitled-pixi-live2d-engine';
import { Live2DAvailableParameter, Live2DBackgroundPlacement, Live2DCharacterEntry, Live2DFitDisplacement, Live2DModelPlacement, Live2DMotionVariant, Live2DParameterState, Live2DPartState, Live2DUnmappedVoiceline, Live2DZoomOptions, MotionDataMap, VoiceDataMap } from './types';
import * as PIXI from 'pixi.js';
export type { Live2DAvailableParameter, Live2DBackgroundPlacement, Live2DCharacterEntry, Live2DFitDisplacement, Live2DModelPayload, Live2DModelPlacement, Live2DMotionVariant, Live2DParameterState, Live2DPartState, Live2DRenderOverride, Live2DUnmappedVoiceline, Live2DZoomOptions, MotionData, MotionDataMap, VoiceData, VoiceDataMap, } from './types';
export declare const ZOOM_MIN = -20;
export declare const ZOOM_MAX = 20;
export declare enum ModelLoadingState {
    IDLE = "idle",
    LOADING = "loading",
    READY = "ready",
    ERROR = "error"
}
export interface Live2DState {
    loading: ModelLoadingState;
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
    focusWeight: number;
    volume: number;
    muted: boolean;
    showHitboxDebug: boolean;
    groupAudioState: Record<string, boolean>;
    isMoveMode: boolean;
    isAlwaysFocus: boolean;
    parameters: Live2DParameterState[];
    parts: Live2DPartState[];
    highlightHoveredPart: boolean;
    overriddenParams: number[];
    isFrozen: boolean;
    motionsPaused: boolean;
    followParameterValues: boolean;
    forceLipSync: boolean;
    renderCaptionsOnCanvas: boolean;
    useCustomInitialPositioning: boolean;
}
export declare class Live2DController {
    app: PIXI.Application;
    model: Live2DModel | undefined;
    private canvas;
    private bgSprite;
    private bgUrl;
    private modelUrl;
    private highlightedPartId;
    private paramOverrides;
    private applyOverrides?;
    private frozenEffects?;
    private GifSource;
    private captionText;
    private captionInsets;
    private isCanvasCaptionSuppressed;
    state: Live2DState;
    private motionMap;
    private voiceMap;
    private normalVoiceMap;
    private currentCharacterCode;
    private currentVariant;
    private currentRenderOverride;
    private assetBaseUrl;
    private fileToMotionId;
    private motionMetadata;
    private motionGroups;
    private isDragging;
    private isForcedDrag;
    private dragStart;
    private modelStart;
    private baseScale;
    private defaultZoom;
    private zoomSpring;
    private resizeObserver;
    private resizeFrame;
    private autoFitOnResize;
    private gestureManager;
    private pinchZoomEnabled;
    private directZoom;
    private loadId;
    private cubism4Promise;
    private hitAreaFrames?;
    private motionStartTime;
    private motionDuration;
    private currentAudio;
    private audioPromiseCache;
    private audioProgressInterval;
    private audioPlayPending;
    private initPromise;
    constructor(canvas: HTMLCanvasElement);
    private initPixi;
    private initializeCubism4;
    private getCanvasSize;
    private handleResize;
    private handleCanvasResize;
    setAutoFitOnResize(enabled: boolean): void;
    private updateCaptionLayout;
    setCaptionInsets(left: number, right: number, bottom?: number): void;
    setCanvasCaptionSuppressed(suppressed: boolean): void;
    private startRendering;
    private applyModelScale;
    loadCharacter(entry: Live2DCharacterEntry, variant?: string, motionData?: MotionDataMap, voiceData?: VoiceDataMap, shouldResetZoom?: boolean, assetBaseUrl?: string, normalVoiceData?: VoiceDataMap): Promise<boolean>;
    private extractDefaultZoom;
    private extractMotionGroupsFromModel;
    private extractMotionDurationsFromModel;
    private loadMotionData;
    private loadVoiceData;
    private bgTransform;
    private bgRequest;
    private bgAutoFit;
    private bgPlaced;
    private bgPlacement;
    setBackground(url: string | null): Promise<void>;
    updateBackground(x: number, y: number, scale: number): void;
    setBackgroundPlacement(placement: Live2DBackgroundPlacement): void;
    private placeBackground;
    private fitScale;
    private applyBackgroundTransform;
    private setupRepeatParameters;
    private removeWindowInteractionListeners;
    private setupInteraction;
    private setupGestureManager;
    private findGroupsForHitArea;
    private handleTap;
    private findMotionId;
    private getAudioUrl;
    private loadAudio;
    private getFallbackAudioUrl;
    private preloadAllVoiceLines;
    private updateGroupAudioState;
    private stopAudio;
    playAudioOnly(motionId: number): Promise<void>;
    private stopAudioProgress;
    private shouldBorrowNormalVoice;
    getUnmappedVoicelines(): Live2DUnmappedVoiceline[];
    private findMotionMetadata;
    private resolveAudioDelay;
    getMotionGroups(): string[];
    getMotionCountForGroup(groupName: string): number;
    getMotionVariants(groupName: string): Live2DMotionVariant[];
    private getMotionLabel;
    private getMotionDuration;
    private playMotionWithAudio;
    playMotionGroup(groupName: string, index?: number): Promise<void>;
    setForceLipSync(enabled: boolean): void;
    setZoom(multiplier: number, options?: Live2DZoomOptions): void;
    zoomAtPoint(multiplier: number, x: number, y: number): void;
    getCurrentZoom(): number;
    applyPlacement(placement: Live2DModelPlacement): void;
    setPinchZoomEnabled(enabled: boolean): void;
    resetZoom(): void;
    startDrag(x: number, y: number, force?: boolean): void;
    handleDrag(x: number, y: number): void;
    endDrag(): void;
    toggleHitboxDebug(enable: boolean): Promise<void>;
    fitModelToScreen(displacement?: Live2DFitDisplacement): void;
    cleanup(): void;
    getAvailableParameters(): Live2DAvailableParameter[];
    private originalIdleGroup;
    stopAllMotions(): void;
    pauseMotions(): void;
    resumeMotions(): void;
    setParameterValue(paramName: string, value: number): void;
    private ensureOverrideHook;
    private removeOverrideHook;
    /**
     * Release one parameter back to animation control
     */
    releaseParameter(index: number): void;
    /**
     * Release every pinned parameter
     */
    releaseAllParameters(): void;
    /**
     * Suspend the per-frame parameter writers while leaving the ticker running so edits still draw
     */
    setFrozen(frozen: boolean): void;
    /**
     * Toggle move/drag mode
     */
    setMoveMode(enabled: boolean): void;
    /**
     * Check if currently dragging (for UI layer)
     */
    get isCurrentlyDragging(): boolean;
    /**
     * Refresh parameters state from model (used after manual parameter changes)
     */
    refreshParametersState(): void;
    /**
     * Get available parts with current opacity values and update state
     */
    refreshPartsState(): Live2DPartState[];
    /**
     * Set part opacity by ID
     */
    setPartOpacity(id: string, opacity: number): void;
    /**
     * Reset all parts to full opacity
     */
    resetPartOpacities(): void;
    /**
     * Tint one part with an additive screen colour so hovering its label reveals it on the model
     */
    highlightPart(id: string | null): void;
    /**
     * Drop the highlight without touching state the next model load rebuilds
     */
    clearPartHighlight(): void;
    /**
     * Enable/disable real-time parameter following
     */
    setFollowParameters(enabled: boolean): void;
    setFocusWeight(weight: number): void;
    getVolume(): number;
    setVolume(volume: number): void;
    setMuted(muted: boolean): void;
    private applyVolume;
    setAlwaysFocus(enabled: boolean): void;
    private handleGlobalPointerMove;
    private cleanupModel;
    private handleGlobalTouchMove;
    private handleGlobalPointerUp;
    private handleGlobalTouchEnd;
    private removeTouchListeners;
    private processMove;
}
