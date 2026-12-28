import * as PIXI from 'pixi.js';
import type { Live2DModel } from 'untitled-pixi-live2d-engine';
import { Spring } from './spring';
import type { VoiceCache } from './voiceCache';
import type {
    Live2DAvailableParameter,
    Live2DCharacterEntry,
    Live2DFitDisplacement,
    Live2DLayerSnapshot,
    Live2DLoadRequest,
    Live2DModelPlacement,
    Live2DMotionVariant,
    Live2DParameterState,
    Live2DPartState,
    Live2DUnmappedVoiceline,
    Live2DZoomOptions,
    MotionData,
    MotionDataMap,
    VoiceDataMap,
} from './types';

const ZOOM_BASE = 1.1;

export enum ModelLoadingState {
    IDLE = 'idle',
    LOADING = 'loading',
    READY = 'ready',
    ERROR = 'error',
}

interface ExtendedModelSettings {
    layout?: {
        scale?: number;
        Scale?: number;
        [key: string]: any;
    };
    json?: {
        layout?: {
            scale?: number;
            Scale?: number;
        };
        FileReferences?: {
            Layout?: {
                Scale?: number;
            };
        };
    };
}

interface PrivateMotion {
    _motionData?: {
        duration: number;
    };
    File?: string;
}

interface ExtendedMotionManager {
    definitions: Record<string, any[]>;
    groups: {
        idle: string | null;
        [key: string]: any;
    };
    motionGroups?: Record<string, any[]>;
    currentAudio?: { duration: number; isPlaying: boolean; volume: number } | null;
    stopAllMotions?: () => void;
    loadMotion: (group: string, index: number) => Promise<any>;
}

interface ExtendedInternalModel {
    settings: ExtendedModelSettings;
    motionManager: ExtendedMotionManager;
    coreModel: any;
    originalWidth: number;
    originalHeight: number;
    on(event: string, callback: () => void): void;
    getDrawableBounds(index: number): { x: number; y: number; width: number; height: number };
    hitAreas?: Record<string, { index: number }>;
    focusController: {
        focus(x: number, y: number, instant?: boolean): void;
    };
}

interface PreparedMotions {
    groups: string[];
    durations: Record<string, number[]>;
}

interface HitboxFrames {
    container: PIXI.Container;
    graphics: PIXI.Graphics;
    names: string[];
    labels: PIXI.Text[];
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
    getCanvasSize(): { width: number; height: number };
    getVolume(): number;
}

function sleep(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

function pickWeighted<T>(items: { item: T; weight: number }[]): T {
    let random = Math.random() * items.reduce((sum, { weight }) => sum + weight, 0);
    for (const { item, weight } of items) {
        random -= weight;
        if (random <= 0) return item;
    }
    return items[0].item;
}

/**
 * One model on the canvas with its own playback and placement and edits
 */
export class Live2DLayer {
    readonly id: string;
    readonly container = new PIXI.Container();

    model: Live2DModel | undefined;
    label = $state('');

    public state: Live2DLayerState = $state<Live2DLayerState>({
        loading: ModelLoadingState.IDLE,
        hasModel: false,
        loadingStep: 'Loading model data',
        error: null,
        caption: null,
        motionProgress: 0,
        showProgressBar: false,
        isMotionPlaying: false,
        motionGroups: [],
        currentMotionGroup: null,
        currentMotionIndex: 0,
        scaleMultiplier: 0,
        groupAudioState: {},
        parameters: [],
        parts: [],
        overriddenParams: [],
        isFrozen: false,
        motionsPaused: false,
        forceLipSync: false,
    });

    private host: Live2DLayerHost;
    private isVisible = $state(true);
    private destroyed = false;
    private loadId = 0;
    private lastRequest: Live2DLoadRequest | null = null;

    private motionMap: MotionDataMap = $state.raw({});
    private voiceMap: VoiceDataMap = $state.raw({});
    private normalVoiceMap: VoiceDataMap = $state.raw({});
    private fileToMotionId: Record<string, number> = {};
    private motionDurations: Record<string, number[]> = {};
    private motionGroups: string[] = [];

    private characterCode = '';
    private variant = '';
    private renderOverride: Live2DCharacterEntry['renderOverride'];
    private assetBaseUrl = '/assets';

    private highlightedPartId: string | null = null;
    private paramOverrides = new Map<number, number>();
    private partOverrides = new Map<string, number>();
    private applyOverrides?: () => void;
    private frozenEffects?: { breath: unknown; physics: unknown; pose: unknown; eyeBlink: unknown };
    private originalIdleGroup: string | null = null;
    private hitboxFrames?: HitboxFrames;

    private baseScale = 0.1;
    private zoomSpring = new Spring(0, { stiffness: 0.1, damping: 0.8 });
    private directZoom: number | null = null;
    private fitOrigin = { x: 0, y: 0 };
    private fitDisplacement: Live2DFitDisplacement | undefined;

    private playId = 0;
    private motionStartTime = 0;
    private motionDuration = 0;
    private currentAudio: HTMLAudioElement | null = null;
    private audioProgressInterval: number | null = null;
    private audioPlayPending = false;
    private voiceOwner: object = {};

    constructor(host: Live2DLayerHost, id: string) {
        this.host = host;
        this.id = id;
    }

    get visible(): boolean {
        return this.isVisible;
    }

    get request(): Live2DLoadRequest | null {
        return this.lastRequest;
    }

    private get internal(): ExtendedInternalModel | undefined {
        return this.model?.internalModel as unknown as ExtendedInternalModel | undefined;
    }

    /**
     * Load a model and swap it in once it is ready
     */
    async load(request: Live2DLoadRequest): Promise<boolean> {
        if (this.destroyed) return false;

        const myLoadId = ++this.loadId;
        const isStale = () => this.destroyed || this.loadId !== myLoadId;
        const { entry, variant = 'normal', assetBaseUrl = '/assets', motionData, voiceData } = request;
        this.lastRequest = request;

        this.cancelPlayback();
        this.state.loading = ModelLoadingState.LOADING;
        this.state.loadingStep = 'Starting renderer';
        this.state.error = null;

        let newModel: Live2DModel | undefined;
        try {
            await this.host.ready;
            if (isStale()) return false;

            const { Live2DModel } = await import('untitled-pixi-live2d-engine/cubism');
            if (isStale()) return false;

            this.state.loadingStep = 'Loading textures';
            const dirName = entry.directory || entry.code;
            const modelUrl = `${assetBaseUrl}/models/${dirName}/${variant}/${dirName}.model3.json`;
            try {
                newModel = (await Live2DModel.from(modelUrl, {
                    autoHitTest: false,
                    autoFocus: false,
                    lipSyncGain: 1.0,
                    lipSyncWeight: 0.4,
                })) as unknown as Live2DModel;
            } catch (loadErr: any) {
                throw new Error(`Failed to load Live2D model: ${loadErr.message}`);
            }

            if (!isStale()) {
                this.state.loadingStep = 'Loading animations';
                this.assertLayoutScale(newModel);
                this.assertMetadata(entry, motionData, voiceData);
            }
            const motions = isStale() ? null : await this.prepareMotions(newModel);

            if (!motions || isStale()) {
                newModel.destroy({ children: true });
                return false;
            }

            this.swapModel(newModel, motions, request);
            return true;
        } catch (err: any) {
            if (newModel && newModel !== this.model) newModel.destroy({ children: true });
            if (!isStale()) {
                this.state.error = err.message;
                this.state.loading = ModelLoadingState.ERROR;
            }
            return false;
        }
    }

    async reload(): Promise<boolean> {
        if (!this.lastRequest) return false;
        return this.load({ ...this.lastRequest, resetZoom: true, keepPlacement: false });
    }

    /**
     * Discard the result of any load in progress
     */
    cancelLoad() {
        this.loadId++;
    }

    private swapModel(model: Live2DModel, motions: PreparedMotions, request: Live2DLoadRequest) {
        const placement = request.keepPlacement && this.model ? this.getPlacement() : null;

        this.teardownModel();

        this.model = model;
        this.state.hasModel = true;
        this.characterCode = request.entry.code;
        this.variant = request.variant ?? 'normal';
        this.renderOverride = request.entry.renderOverride;
        this.assetBaseUrl = request.assetBaseUrl ?? '/assets';
        this.motionGroups = motions.groups;
        this.motionDurations = motions.durations;
        this.indexMotions(request.motionData ?? {});
        this.voiceMap = request.voiceData ?? {};
        this.normalVoiceMap = request.normalVoiceData ?? {};

        const previousOwner = this.voiceOwner;
        this.voiceOwner = {};
        this.state.groupAudioState = {};
        void this.preloadVoiceLines(model);
        this.host.voices.release(previousOwner);

        this.state.motionGroups = [...this.motionGroups];
        this.setForceLipSync(this.isIdleOnly() || this.shouldBorrowNormalVoice());

        this.container.addChild(model);
        if (request.resetZoom !== false && !placement) this.resetZoom();
        this.fitModelToScreen(placement?.displacement ?? request.displacement);
        if (placement) this.restorePlacement(placement);

        this.setupInteraction(model);
        this.applyVisibility();
        this.toggleHitboxes(this.host.hitboxesVisible);

        this.refreshParametersState();
        this.refreshPartsState();

        this.state.loadingStep = '';
        this.state.loading = ModelLoadingState.READY;
    }

    private assertLayoutScale(model: Live2DModel) {
        const settings = (model.internalModel as unknown as ExtendedInternalModel | undefined)?.settings;
        if (!settings) throw new Error('Model internal structure not ready for zoom extraction');

        const layouts = [settings.json?.FileReferences?.Layout, settings.json?.layout, settings.layout];
        const hasScale = layouts.some((layout: { scale?: unknown; Scale?: unknown } | undefined) => {
            return typeof layout?.scale === 'number' || typeof layout?.Scale === 'number';
        });
        if (!hasScale) throw new Error('Layout.Scale not found in model metadata (raw JSON check failed)');
    }

    private assertMetadata(entry: Live2DCharacterEntry, motionData?: MotionDataMap, voiceData?: VoiceDataMap) {
        if (!motionData) throw new Error('Motion data not provided by server');
        if (Object.keys(motionData).length === 0) {
            throw new Error('Motion data is empty for model ' + entry.id);
        }
        if (!voiceData) throw new Error('Voice data not provided by server for model ' + entry.id);
        if (typeof voiceData !== 'object') {
            throw new Error('Invalid voice data structure: expected object, got ' + typeof voiceData);
        }
    }

    private async prepareMotions(model: Live2DModel): Promise<PreparedMotions> {
        const motionManager = (model.internalModel as unknown as ExtendedInternalModel).motionManager;
        if (!motionManager?.definitions) throw new Error('Motion manager definitions not available');

        const groups = Object.keys(motionManager.definitions);
        await Promise.all(
            groups.flatMap((group) => {
                const definitions = motionManager.definitions[group];
                const count = Array.isArray(definitions) ? definitions.length : definitions ? 1 : 0;
                return Array.from({ length: count }, (_, i) =>
                    motionManager.loadMotion(group, i).catch((err: any) => {
                        throw new Error(`Failed to load motion ${group}[${i}]: ${err.message}`);
                    }),
                );
            }),
        );

        const durations: Record<string, number[]> = {};
        for (const group of groups) {
            const loaded = motionManager.motionGroups?.[group];
            if (!loaded?.length) throw new Error(`No motions loaded for group ${group}`);

            durations[group] = Array.from(loaded as (PrivateMotion | null | undefined)[], (motion, i) => {
                const duration = motion?._motionData?.duration;
                if (duration === undefined) throw new Error(`Motion ${group}[${i}] did not load`);
                if (duration <= 0) throw new Error(`Invalid duration for ${group}[${i}]: ${duration}`);
                return duration;
            });
        }
        return { groups, durations };
    }

    private indexMotions(motionData: MotionDataMap) {
        const motionMap: MotionDataMap = {};
        this.fileToMotionId = {};

        for (const motion of Object.values(motionData)) {
            motionMap[motion.id] = motion;
            if (!motion.motion_name) continue;

            const path = motion.motion_name.replace('.mtn', '.motion3.json');
            this.fileToMotionId[path] = motion.id;
            this.fileToMotionId[path.split('/').pop() || ''] = motion.id;
        }
        this.motionMap = motionMap;
    }

    private setupInteraction(model: Live2DModel) {
        const internal = model.internalModel as unknown as ExtendedInternalModel;
        model.eventMode = 'static';

        if (!this.host.shared.isAlwaysFocus) internal.focusController?.focus(0, 0, true);

        model.on('hit', (hitAreas: string[]) => {
            if (this.state.showProgressBar) return;
            this.handleHit(hitAreas);
        });

        internal.coreModel?.setOverrideFlagForModelParameterRepeat?.(false);

        internal.on('afterMotionUpdate', () => {
            if (!this.state.showProgressBar || !this.motionStartTime) return;
            if (Date.now() - this.motionStartTime < this.motionDuration * 1000 + 50) return;

            this.motionStartTime = 0;
            const playId = this.playId;
            setTimeout(() => {
                if (this.playId !== playId) return;
                this.state.showProgressBar = false;
                this.state.isMotionPlaying = false;
                this.state.motionProgress = 0;
            }, 50);
        });
    }

    tick(deltaTime: number) {
        this.zoomSpring.update(deltaTime);
        this.applyModelScale();

        if (this.state.isMotionPlaying) {
            const elapsed = this.motionStartTime ? Date.now() - this.motionStartTime : 0;
            const progress = elapsed > 0 ? Math.min(elapsed / (this.motionDuration * 1000), 1) : 0;
            this.state.motionProgress = progress;

            if (progress >= 1) {
                this.state.isMotionPlaying = false;
                this.state.motionProgress = 0;
                this.state.caption = null;
            }
        } else {
            this.state.motionProgress = 0;
        }

        if (this.isVisible) this.drawHitboxes();
    }

    setVisible(visible: boolean) {
        if (this.isVisible === visible) return;
        this.isVisible = visible;
        if (!visible) this.stopAllMotions();
        this.applyVisibility();
    }

    /**
     * Show and update the model only while the layer is visible. `autoUpdate` must be assigned only on change: the engine
     * adds another ticker listener each time it is set to true, which doubles motion speed
     */
    private applyVisibility() {
        if (!this.model) return;
        this.model.visible = this.isVisible;
        const { automator } = this.model;
        if (automator.autoUpdate !== this.isVisible) automator.autoUpdate = this.isVisible;
    }

    hitTest(x: number, y: number): boolean {
        if (!this.model || !this.isVisible) return false;
        return this.model.hitTest(x, y).length > 0;
    }

    containsPoint(x: number, y: number): boolean {
        if (!this.model || !this.isVisible) return false;
        return this.model.containsPoint(this.model.toLocal(new PIXI.Point(x, y)));
    }

    /**
     * Turn the gaze towards a point on the canvas
     */
    focusAt(x: number, y: number) {
        const internal = this.internal;
        if (!this.model || !internal || !this.isVisible || this.state.isFrozen) return;

        const point = new PIXI.Point();
        this.model.toModelPosition(new PIXI.Point(x, y), point);

        const weight = this.host.shared.focusWeight;
        let focusX = ((point.x / internal.originalWidth) * 2 - 1) * weight;
        let focusY = -((point.y / internal.originalHeight) * 2 - 1) * weight;

        const magnitude = Math.hypot(focusX, focusY);
        if (magnitude > 1) {
            focusX /= magnitude;
            focusY /= magnitude;
        }
        internal.focusController.focus(focusX, focusY);
    }

    resetFocus() {
        this.internal?.focusController?.focus(0, 0);
    }

    private isIdleOnly(): boolean {
        return this.motionGroups.length === 0 || (this.motionGroups.length === 1 && this.motionGroups[0] === 'Idle');
    }

    private getDefinitions(group: string): { File: string }[] {
        return this.internal?.motionManager.definitions[group] ?? [];
    }

    private findGroupsForHitArea(area: string): string[] {
        const isHurtVariant = this.variant !== 'normal';
        const matchingFiles = new Set(
            Object.values(this.motionMap)
                .filter((m) => m.touch_area === area && Boolean(m.is_hurt) === isHurtVariant)
                .map((m) => (m.motion_name.split('/').pop() || '').replace('.mtn', '.motion3.json')),
        );
        if (matchingFiles.size === 0) return [];

        return Object.keys(this.internal?.motionManager.definitions ?? {}).filter((group) =>
            this.getDefinitions(group).some((def) => matchingFiles.has(def.File.split('/').pop() || '')),
        );
    }

    private handleHit(hitAreas: string[]) {
        const groups = new Set(hitAreas.flatMap((area) => this.findGroupsForHitArea(area)));

        if (groups.size === 0) {
            if (!this.isIdleOnly() && !this.shouldBorrowNormalVoice()) return;
            const voicelines = this.getUnmappedVoicelines();
            if (voicelines.length === 0) return;
            void this.playAudioOnly(voicelines[Math.floor(Math.random() * voicelines.length)].motionId);
            return;
        }

        const probability = (file: string) => this.findMotionMetadata(file)?.probability ?? 1.0;
        const weightedGroups = [...groups].map((group) => {
            const definitions = this.getDefinitions(group);
            const total = definitions.reduce((sum, def) => sum + probability(def.File), 0);
            return { item: group, weight: total / definitions.length };
        });
        const group = pickWeighted(weightedGroups);
        const index = pickWeighted(
            this.getDefinitions(group).map((def, i) => ({ item: i, weight: probability(def.File) })),
        );
        void this.startMotion(group, index, false);
    }

    private findMotionId(file: string): number | undefined {
        return (
            this.fileToMotionId[file] ||
            this.fileToMotionId[file.split('/').pop() || ''] ||
            this.fileToMotionId[file.replace('.mtn', '.motion3.json')] ||
            undefined
        );
    }

    private findMotionMetadata(file: string): MotionData | undefined {
        const motionId = this.findMotionId(file);
        return motionId === undefined ? undefined : this.motionMap[motionId];
    }

    private getAudioUrl(charCode: string, voiceKey: string): string {
        const baseId = (charCode || this.characterCode.split('_')[0]).toUpperCase();
        return `${this.assetBaseUrl}/audio/${baseId}/${baseId}_${voiceKey}_JP.ogg`;
    }

    private loadAudio(url: string): Promise<string> {
        return this.host.voices.load(this.voiceOwner, url, this.getFallbackAudioUrl(url));
    }

    private getFallbackAudioUrl(originalUrl: string): string | undefined {
        const voiceKey = originalUrl.match(/_([A-Z0-9_]+)_JP\.ogg$/i)?.[1];
        if (!voiceKey) return undefined;

        const baseId = this.characterCode.split('_')[0].toUpperCase();
        const fallbackBaseId = baseId.endsWith('MOD') ? baseId.slice(0, -3) : baseId + 'MOD';
        return `${this.assetBaseUrl}/audio/${fallbackBaseId}/${fallbackBaseId}_${voiceKey}_JP.ogg`;
    }

    private async preloadVoiceLines(model: Live2DModel) {
        const loads = Object.values(this.voiceMap)
            .filter((voice) => voice.voice_key)
            .map(async (voice) => {
                await this.loadAudio(this.getAudioUrl(voice.char_code, voice.voice_key));
                if (this.model === model) this.updateGroupAudioState(voice.voice_key);
            });
        await Promise.allSettled(loads);
    }

    private updateGroupAudioState(loadedKey: string) {
        for (const group of this.motionGroups) {
            this.getDefinitions(group).forEach((def, index) => {
                const motionId = def?.File ? this.findMotionId(def.File) : undefined;
                if (motionId && this.voiceMap[motionId]?.voice_key === loadedKey) {
                    this.state.groupAudioState[`${group}:${index}`] = true;
                }
            });
        }
    }

    private stopAudio() {
        this.currentAudio?.pause();
        this.currentAudio = null;
        try {
            this.model?.stopSpeaking();
        } catch (err) {}
    }

    private resetPlaybackState() {
        this.audioPlayPending = false;
        if (this.audioProgressInterval !== null) {
            clearInterval(this.audioProgressInterval);
            this.audioProgressInterval = null;
        }
        this.state.showProgressBar = false;
        this.state.isMotionPlaying = false;
        this.state.motionProgress = 0;
        this.state.caption = null;
        this.motionStartTime = 0;
        this.motionDuration = 0;
    }

    /**
     * Stop the current voice and cancel any playback still starting
     */
    private cancelPlayback() {
        this.playId++;
        this.stopAudio();
        this.resetPlaybackState();
    }

    async playAudioOnly(motionId: number) {
        if (this.audioPlayPending) return;

        const model = this.model;
        const voice = this.voiceMap[motionId] || this.normalVoiceMap[motionId];
        if (!model || !this.isVisible || !voice?.voice_key) return;

        const playId = ++this.playId;
        const finish = () => {
            if (this.playId === playId) this.resetPlaybackState();
        };

        this.resetPlaybackState();
        this.audioPlayPending = true;
        this.state.showProgressBar = true;
        this.state.isMotionPlaying = true;

        try {
            const blobUrl = await this.loadAudio(this.getAudioUrl(voice.char_code, voice.voice_key));
            if (this.playId !== playId) return;

            this.stopAudio();
            const played = await model.speak(blobUrl, {
                volume: this.host.getVolume(),
                onFinish: finish,
                onError: (err: Error) => {
                    console.error('[gfl] Audio playback error:', err);
                    finish();
                },
            });

            if (this.playId !== playId) {
                if (played && this.model === model && !this.audioPlayPending) model.stopSpeaking();
                return;
            }
            if (!played) {
                finish();
                return;
            }

            const getAudio = () => this.internal?.motionManager.currentAudio;
            this.state.caption = voice.caption;
            this.motionStartTime = Date.now();
            this.motionDuration = getAudio()?.duration ?? 0;
            this.applyVolume();

            this.audioProgressInterval = window.setInterval(() => {
                if (!getAudio()?.isPlaying) finish();
            }, 100);
        } catch (err) {
            console.error('[gfl] Failed to play audio-only:', err);
            finish();
        }
    }

    private async playVoiceAfter(url: string, delaySeconds: number, playId: number) {
        try {
            const [blobUrl] = await Promise.all([this.loadAudio(url), sleep(delaySeconds * 1000)]);
            if (this.playId !== playId) return;

            this.currentAudio?.pause();
            const audio = new Audio(blobUrl);
            this.currentAudio = audio;
            audio.volume = this.host.getVolume();
            audio.onended = () => {
                if (this.currentAudio === audio) this.currentAudio = null;
            };
            await audio.play();
        } catch (err) {
            if (this.playId === playId) console.error('[gfl] Error playing audio:', err);
        }
    }

    private async startMotion(group: string, index: number, allowLipSync: boolean) {
        const model = this.model;
        const file = this.getDefinitions(group)[index]?.File;
        if (!model || !this.isVisible || !file) return;

        const duration = this.getMotionDuration(group, index);
        const playId = ++this.playId;
        this.resetPlaybackState();

        this.motionDuration = duration;
        this.motionStartTime = Date.now();
        this.state.showProgressBar = true;
        this.state.isMotionPlaying = true;
        this.state.motionsPaused = false;
        this.state.currentMotionGroup = group;
        this.state.currentMotionIndex = index;

        const motionId = this.findMotionId(file);
        const voice = motionId === undefined ? undefined : this.voiceMap[motionId];
        const audioUrl = voice?.voice_key ? this.getAudioUrl(voice.char_code, voice.voice_key) : undefined;
        const audioDelay = (this.findMotionMetadata(file)?.delay ?? 0) / 1000;
        this.state.caption = audioUrl && voice ? voice.caption : null;

        if (allowLipSync && this.state.forceLipSync && audioUrl) {
            const sound = await this.loadAudio(audioUrl).catch(() => undefined);
            if (sound && audioDelay > 0) await sleep(audioDelay * 1000);
            if (this.playId !== playId) return;

            await model.motion(group, index, 2, { sound, volume: this.host.getVolume(), loop: false });
            if (this.playId === playId) this.applyVolume();
            return;
        }

        await model.motion(group, index, 2, { loop: false });
        if (audioUrl && this.playId === playId) void this.playVoiceAfter(audioUrl, audioDelay, playId);
    }

    private shouldBorrowNormalVoice(): boolean {
        if (this.variant === 'normal') return false;
        return !Object.values(this.voiceMap).some((v) => v && v.voice_key);
    }

    getUnmappedVoicelines(): Live2DUnmappedVoiceline[] {
        const unmapped = new Map<string, Live2DUnmappedVoiceline>();
        const idleFiles = ['motions/idle.mtn', 'motions/daiji.mtn', 'motions/daiji_idle_01.mtn'];

        const collect = (voices: VoiceDataMap, skipMapped: boolean) => {
            for (const [motionIdStr, voice] of Object.entries(voices)) {
                const motionId = Number(motionIdStr);
                if (!voice?.voice_key || unmapped.has(voice.voice_key)) continue;

                const motionName = this.motionMap[motionId]?.motion_name;
                if (skipMapped && motionName && !idleFiles.includes(motionName)) continue;

                unmapped.set(voice.voice_key, {
                    motionId,
                    voice_key: voice.voice_key,
                    caption: voice.caption || voice.voice_key,
                });
            }
        };

        collect(this.voiceMap, true);
        if (unmapped.size === 0 && this.shouldBorrowNormalVoice()) collect(this.normalVoiceMap, false);
        return [...unmapped.values()];
    }

    getMotionGroups(): string[] {
        return this.motionGroups;
    }

    getMotionCountForGroup(groupName: string): number {
        return this.motionDurations[groupName]?.length ?? 0;
    }

    getMotionVariants(groupName: string): Live2DMotionVariant[] {
        const definitions = this.getDefinitions(groupName);
        return Array.from({ length: this.getMotionCountForGroup(groupName) }, (_, index) => ({
            index,
            label: this.getMotionLabel(groupName, index, definitions[index]?.File),
        }));
    }

    private getMotionLabel(groupName: string, index: number, file: string | undefined): string {
        const fallback = `${groupName} ${this.getMotionCountForGroup(groupName) > 1 ? index + 1 : ''}`;
        const meta = file ? this.findMotionMetadata(file) : undefined;
        if (!meta || !meta.touch_area || meta.touch_area === '0') return fallback;

        const area = meta.touch_area.charAt(0).toUpperCase() + meta.touch_area.slice(1);
        const sameArea = Object.values(this.motionMap).filter(
            (m) => m.touch_area === meta.touch_area && Boolean(m.is_hurt) === Boolean(meta.is_hurt),
        );
        return `${area} ${sameArea.length > 1 ? sameArea.findIndex((m) => m.id === meta.id) + 1 : ''}`;
    }

    private getMotionDuration(groupName: string, index: number): number {
        const duration = this.motionDurations[groupName]?.[index];
        if (duration === undefined) {
            throw new Error(`[Motion Duration] No metadata found for ${groupName}[${index}]`);
        }
        return duration;
    }

    async playMotionGroup(groupName: string, index: number = 0) {
        if (!this.model || this.state.showProgressBar) return;
        await this.startMotion(groupName, index, true);
    }

    setForceLipSync(enabled: boolean) {
        this.state.forceLipSync = enabled;
        if (this.model?.internalModel) (this.model.internalModel as any).lipSync = enabled;
    }

    /**
     * Stop motions along with their voice and caption
     */
    stopAllMotions() {
        this.internal?.motionManager.stopAllMotions?.();
        this.cancelPlayback();
    }

    pauseMotions() {
        const motionManager = this.internal?.motionManager;
        if (!motionManager) return;

        this.stopAllMotions();
        if (motionManager.groups.idle !== null) this.originalIdleGroup = motionManager.groups.idle;
        motionManager.groups.idle = null;
        this.state.motionsPaused = true;
    }

    resumeMotions() {
        const motionManager = this.internal?.motionManager;
        if (!motionManager) return;

        if (this.originalIdleGroup) motionManager.groups.idle = this.originalIdleGroup;
        this.state.motionsPaused = false;
    }

    applyVolume() {
        const volume = this.host.getVolume();
        if (this.currentAudio) this.currentAudio.volume = volume;
        const engineAudio = this.internal?.motionManager.currentAudio;
        if (engineAudio) engineAudio.volume = volume;
    }

    private applyModelScale() {
        this.model?.scale.set(this.baseScale * Math.pow(ZOOM_BASE, this.getCurrentZoom()));
    }

    setZoom(multiplier: number, options?: Live2DZoomOptions) {
        this.state.scaleMultiplier = multiplier;
        this.directZoom = options?.hard ? multiplier : null;
        this.zoomSpring.set(multiplier, { instant: options?.hard });
    }

    zoomAtPoint(multiplier: number, x: number, y: number) {
        if (this.model) {
            const ratio = Math.pow(ZOOM_BASE, multiplier - this.getCurrentZoom());
            const { x: modelX, y: modelY } = this.model.position;
            this.model.position.set(x + (modelX - x) * ratio, y + (modelY - y) * ratio);
        }
        this.setZoom(multiplier, { hard: true });
    }

    getCurrentZoom(): number {
        return this.directZoom ?? this.zoomSpring.current;
    }

    resetZoom() {
        this.setZoom(0, { hard: true });
    }

    applyPlacement(placement: Live2DModelPlacement) {
        if (!this.model) return;

        const { zoom, offsetX, offsetY, absX, absY } = placement;
        if (offsetX !== undefined || offsetY !== undefined) {
            this.fitModelToScreen({ x: offsetX, y: offsetY });
        }
        if (absX !== undefined || absY !== undefined) {
            this.model.position.set(absX ?? this.model.position.x, absY ?? this.model.position.y);
        }
        if (zoom !== undefined) this.setZoom(zoom, { hard: true });
    }

    fitModelToScreen(displacement?: Live2DFitDisplacement) {
        const model = this.model;
        if (!model) return;

        this.fitDisplacement = displacement;
        model.scale.set(1.0);
        model.anchor.set(0.5, 0.5);

        const width = model.internalModel.width || model.width;
        const height = model.internalModel.height || model.height;
        if (!width || !height) {
            this.baseScale = 1.0;
            this.applyModelScale();
            return;
        }

        const canvas = this.host.getCanvasSize();
        let fitScale = Math.min(canvas.width / width, canvas.height / height) * 0.85;
        let centerX = canvas.width / 2 + (displacement?.x ?? 0);
        let centerY = canvas.height / 2 + (displacement?.y ?? 0);

        if (this.host.shared.useCustomInitialPositioning) {
            try {
                const { CanvasOriginX: originX, CanvasOriginY: originY } = (
                    model.internalModel.coreModel as any
                ).getModel().canvasinfo;

                const override = this.renderOverride;
                if (typeof override?.scale === 'number') fitScale *= override.scale;

                if (override?.origin !== false && typeof originX === 'number' && typeof originY === 'number') {
                    centerX -= ((width / 2 - originX) / 2) * fitScale;
                    centerY -= Math.max(0, (height / 2 - originY) / 2) * fitScale;
                }
                if (typeof override?.y === 'number') centerY -= override.y * fitScale;
            } catch (e) {}
        }

        model.position.set(centerX, centerY);
        this.fitOrigin = { x: centerX, y: centerY };
        this.baseScale = fitScale;
        this.applyModelScale();
    }

    /**
     * Fit the model to a resized canvas without losing where it was moved to
     */
    refit() {
        if (!this.model) return;
        const previousScale = this.baseScale;
        const placement = this.getPlacement();
        this.fitModelToScreen(placement.displacement);
        const ratio = previousScale > 0 ? this.baseScale / previousScale : 1;
        this.model.position.set(
            this.fitOrigin.x + placement.offsetX * ratio,
            this.fitOrigin.y + placement.offsetY * ratio,
        );
    }

    private getPlacement() {
        return {
            offsetX: this.model ? this.model.position.x - this.fitOrigin.x : 0,
            offsetY: this.model ? this.model.position.y - this.fitOrigin.y : 0,
            zoom: this.state.scaleMultiplier,
            displacement: this.fitDisplacement,
        };
    }

    private restorePlacement(placement: { offsetX: number; offsetY: number; zoom: number }) {
        this.model?.position.set(this.fitOrigin.x + placement.offsetX, this.fitOrigin.y + placement.offsetY);
        this.setZoom(placement.zoom, { hard: true });
    }

    /**
     * Capture placement and manual edits to apply to another layer
     */
    getSnapshot(): Live2DLayerSnapshot {
        return {
            ...this.getPlacement(),
            parameters: this.state.parameters
                .filter((p) => this.paramOverrides.has(p.index))
                .map((p) => ({ name: p.name, value: this.paramOverrides.get(p.index)! })),
            parts: [...this.partOverrides].map(([id, opacity]) => ({ id, opacity })),
        };
    }

    applySnapshot(snapshot: Live2DLayerSnapshot) {
        if (!this.model) return;
        this.fitModelToScreen(snapshot.displacement);
        this.restorePlacement(snapshot);
        for (const { name, value } of snapshot.parameters) this.setParameterValue(name, value);
        for (const { id, opacity } of snapshot.parts) this.setPartOpacity(id, opacity);
    }

    toggleHitboxes(enable: boolean) {
        if (enable && !this.hitboxFrames && this.model) {
            const container = new PIXI.Container();
            const graphics = new PIXI.Graphics();
            container.addChild(graphics);

            const names = Object.keys(this.internal?.hitAreas ?? {});
            const labels = names.map((name) =>
                container.addChild(
                    new PIXI.Text({
                        text: name,
                        style: { fontSize: 24, fill: '#ffffff', stroke: { color: '#000000', width: 4 } },
                    }),
                ),
            );
            this.hitboxFrames = { container, graphics, names, labels };
            this.model.addChild(container);
        } else if (!enable && this.hitboxFrames) {
            this.hitboxFrames.container.destroy({ children: true });
            this.hitboxFrames = undefined;
        }
    }

    private drawHitboxes() {
        const model = this.model;
        const internal = this.internal as any;
        if (!this.hitboxFrames || !model || !internal) return;

        const { container, graphics, names, labels } = this.hitboxFrames;
        const pointer = this.host.app.renderer.events.pointer.global;
        const activeAreas = new Set(model.hitTest(pointer.x, pointer.y));
        const matrix = container.worldTransform;
        const scale = 1 / Math.sqrt(matrix.a ** 2 + matrix.b ** 2);
        const lineWidth = 4 * scale;
        const transform = internal.localTransform;

        graphics.clear();
        names.forEach((name, i) => {
            const hitArea = internal.hitAreas[name];
            const label = labels[i];
            label.visible = activeAreas.has(name);

            if (hitArea.index < 0) {
                const index = internal.getDrawableIndex(hitArea.id);
                if (index < 0) return;
                hitArea.index = index;
            }

            const bounds = internal.getDrawableBounds(hitArea.index);
            const x = bounds.x * transform.a + transform.tx;
            const y = bounds.y * transform.d + transform.ty;

            graphics
                .setStrokeStyle({ width: lineWidth, color: label.visible ? 0x1ec832 : 0xe31a1a })
                .rect(x, y, bounds.width * transform.a, bounds.height * transform.d)
                .stroke();

            label.position.set(x + lineWidth, y + lineWidth);
            label.scale.set(scale);
        });
    }

    getAvailableParameters(): Live2DAvailableParameter[] {
        try {
            const parameters = this.internal?.coreModel?.getModel?.()?.parameters;
            if (!parameters) return [];

            return Array.from({ length: parameters.count }, (_, i) => ({
                index: i,
                name: parameters.ids[i] || `Unknown_${i}`,
                value: parameters.values[i] ?? 0,
                min: parameters.minimumValues[i] ?? 0,
                max: parameters.maximumValues[i] ?? 0,
                default: parameters.defaultValues[i] ?? 0,
                missing:
                    parameters.values[i] === undefined ||
                    parameters.minimumValues[i] === undefined ||
                    parameters.maximumValues[i] === undefined,
            }));
        } catch (e) {
            return [];
        }
    }

    setParameterValue(paramName: string, value: number) {
        const model = this.model;
        const coreModel = this.internal?.coreModel;
        if (!model || !coreModel) return;

        try {
            const param = this.state.parameters.find((p) => p.name === paramName);
            if (!param) return;

            coreModel.setParameterValueByIndex(param.index, value);
            model.update(0);
            param.value = value;

            this.paramOverrides.set(param.index, value);
            this.state.overriddenParams = [...this.paramOverrides.keys()];
            this.ensureOverrideHook();
        } catch (e) {}
    }

    private ensureOverrideHook() {
        const model = this.model;
        if (!model || this.applyOverrides) return;

        const coreModel = model.internalModel.coreModel as any;
        this.applyOverrides = () => {
            for (const [index, value] of this.paramOverrides) {
                coreModel.setParameterValueByIndex?.(index, value);
            }
        };
        model.internalModel.on('beforeModelUpdate', this.applyOverrides);
    }

    private removeOverrideHook() {
        if (!this.applyOverrides) return;
        this.model?.internalModel.off('beforeModelUpdate', this.applyOverrides);
        this.applyOverrides = undefined;
    }

    /**
     * Release one parameter back to animation control
     */
    releaseParameter(index: number) {
        this.paramOverrides.delete(index);
        this.state.overriddenParams = [...this.paramOverrides.keys()];
        if (this.paramOverrides.size === 0) this.removeOverrideHook();
        this.refreshParametersState();
    }

    releaseAllParameters() {
        this.paramOverrides.clear();
        this.state.overriddenParams = [];
        this.removeOverrideHook();
        this.refreshParametersState();
    }

    /**
     * Hold the pose still while manual parameter edits keep drawing
     */
    setFrozen(frozen: boolean) {
        const internal = this.internal as any;
        if (!internal || frozen === this.state.isFrozen) return;

        if (frozen) {
            this.pauseMotions();
            this.frozenEffects = {
                breath: internal.breath,
                physics: internal.physics,
                pose: internal.pose,
                eyeBlink: internal.eyeBlink,
            };
            internal.breath = undefined;
            internal.physics = undefined;
            internal.pose = undefined;
            internal.eyeBlink = undefined;
            internal.focusController?.focus(0, 0, true);
        } else if (this.frozenEffects) {
            Object.assign(internal, this.frozenEffects);
            this.frozenEffects = undefined;
            this.resumeMotions();
        }

        this.state.isFrozen = frozen;
    }

    /**
     * Refresh parameter state from the model without losing manual values
     */
    refreshParametersState() {
        if (!this.model) return;
        this.state.parameters = this.getAvailableParameters().map((p) => ({
            ...p,
            value: this.paramOverrides.get(p.index) ?? p.value,
            missing: p.missing ?? false,
        }));
    }

    refreshPartsState(): Live2DPartState[] {
        const parts = this.internal?.coreModel?.getModel?.()?.parts;
        if (!parts) return [];

        const snapshot = Array.from(parts.ids as ArrayLike<string>, (id, index) => ({
            id,
            index,
            opacity: parts.opacities[index] ?? 1,
        }));
        this.state.parts = snapshot;
        return snapshot;
    }

    setPartOpacity(id: string, opacity: number) {
        const index = this.state.parts.find((p) => p.id === id)?.index;
        if (index === undefined) return;
        this.internal?.coreModel.setPartOpacityByIndex?.(index, opacity);
        this.partOverrides.set(id, opacity);
        this.refreshPartsState();
    }

    resetPartOpacities() {
        for (const part of this.state.parts) {
            this.internal?.coreModel.setPartOpacityByIndex?.(part.index, 1);
        }
        this.partOverrides.clear();
        this.refreshPartsState();
    }

    highlightPart(id: string | null) {
        if (this.highlightedPartId === id) return;

        const coreModel = this.internal?.coreModel;
        if (!coreModel?.setPartScreenColorByRGBA) return;

        const apply = (partId: string, on: boolean) => {
            const index = this.state.parts.find((p) => p.id === partId)?.index;
            if (index === undefined) return;
            coreModel.setOverrideColorForPartScreenColors?.(index, on);
            const v = on ? 1 : 0;
            coreModel.setPartScreenColorByRGBA(index, v, v, v, 1);
        };

        if (this.highlightedPartId) apply(this.highlightedPartId, false);
        if (id) apply(id, true);
        this.highlightedPartId = id;
    }

    private teardownModel() {
        this.cancelPlayback();
        this.removeOverrideHook();
        this.paramOverrides.clear();
        this.partOverrides.clear();
        this.state.overriddenParams = [];
        this.frozenEffects = undefined;
        this.state.isFrozen = false;
        this.state.motionsPaused = false;
        this.originalIdleGroup = null;
        this.highlightedPartId = null;
        this.hitboxFrames = undefined;

        const model = this.model;
        this.model = undefined;
        this.state.hasModel = false;
        if (!model) return;
        try {
            this.container.removeChild(model);
            model.destroy({ children: true });
        } catch (e) {}
    }

    destroy() {
        if (this.destroyed) return;
        this.destroyed = true;
        this.loadId++;
        this.teardownModel();
        this.host.voices.release(this.voiceOwner);
        this.container.removeFromParent();
        this.container.destroy({ children: true });
    }
}
