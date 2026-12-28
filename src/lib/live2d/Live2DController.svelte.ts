import * as PIXI from 'pixi.js';
import type { Live2DModel } from 'untitled-pixi-live2d-engine';
import { Live2DLayer } from './Live2DLayer.svelte';
import type { Live2DLayerHost, Live2DLayerState, Live2DSharedState } from './Live2DLayer.svelte';
import { isLive2DBackground, loadLive2DBackground, type LoadedBackground } from './live2dBackground';
import { isVideoBackground, keepPlaying, loadVideo } from './videoBackground';
import { VoiceCache } from './voiceCache';
import type {
    Live2DAddLayerOptions,
    Live2DAvailableParameter,
    Live2DBackgroundFrame,
    Live2DBackgroundPlacement,
    Live2DCharacterEntry,
    Live2DFitDisplacement,
    Live2DModelPlacement,
    Live2DMotionVariant,
    Live2DPartState,
    Live2DUnmappedVoiceline,
    Live2DZoomOptions,
    MotionDataMap,
    VoiceDataMap,
} from './types';
export { Live2DLayer, ModelLoadingState } from './Live2DLayer.svelte';
export type { Live2DLayerState, Live2DSharedState } from './Live2DLayer.svelte';
export type {
    Live2DAddLayerOptions,
    Live2DAvailableParameter,
    Live2DBackgroundFrame,
    Live2DBackgroundPlacement,
    Live2DCharacterEntry,
    Live2DFitDisplacement,
    Live2DLayerSnapshot,
    Live2DLoadRequest,
    Live2DModelPayload,
    Live2DModelPlacement,
    Live2DMotionVariant,
    Live2DParameterState,
    Live2DPartState,
    Live2DRenderOverride,
    Live2DUnmappedVoiceline,
    Live2DZoomOptions,
    MotionData,
    MotionDataMap,
    VoiceData,
    VoiceDataMap,
} from './types';

export const ZOOM_MIN = -20;
export const ZOOM_MAX = 20;

const ZOOM_BASE = 1.1;
const TAP_MAX_TRAVEL = 10;

export type Live2DState = Live2DLayerState & Live2DSharedState;

/**
 * Combine shared state and the active layer's state into one live object
 */
function createCombinedState(shared: Live2DSharedState, getActive: () => Live2DLayerState): Live2DState {
    const combined = {} as Live2DState;
    const forward = (key: string, resolve: () => any) =>
        Object.defineProperty(combined, key, {
            enumerable: true,
            get: () => resolve()[key],
            set: (value) => (resolve()[key] = value),
        });

    for (const key of Object.keys(shared)) forward(key, () => shared);
    for (const key of Object.keys(getActive())) forward(key, getActive);
    return combined;
}

/**
 * Renders layered models on one canvas and controls the active one
 */
export class Live2DController {
    app: PIXI.Application;
    readonly state: Live2DState;

    /**
     * Called when a gesture on the canvas makes another layer active
     */
    onLayerSelected: ((id: string) => void) | null = null;

    private canvas: HTMLCanvasElement;
    private modelRoot = new PIXI.Container();
    private voices = new VoiceCache();
    private host: Live2DLayerHost;
    private layerStack: Live2DLayer[] = $state.raw([]);
    private activeLayer: Live2DLayer = $state.raw()!;
    private nextLayerNumber = 1;
    private hitboxesVisible = false;

    private shared: Live2DSharedState = $state<Live2DSharedState>({
        focusWeight: 3,
        volume: 0.25,
        muted: false,
        showHitboxDebug: false,
        isMoveMode: false,
        isAlwaysFocus: false,
        highlightHoveredPart: true,
        followParameterValues: false,
        renderCaptionsOnCanvas: false,
        useCustomInitialPositioning: true,
    });

    private bgSprite: PIXI.Container | null = null;
    private bgSize = { width: 0, height: 0 };
    private bgUrl: string | null = null;
    private GifSource: any;
    private captionText: PIXI.Text | null = null;
    private captionInsets = { left: 0, right: 0, bottom: 0 };
    private isCanvasCaptionSuppressed = false;

    private isDragging = false;
    private isForcedDrag = false;
    private dragStart = { x: 0, y: 0 };
    private modelStart = { x: 0, y: 0 };

    private resizeObserver: ResizeObserver | null = null;
    private resizeFrame: number | null = null;
    private autoFitOnResize = false;

    private pressedPointers = new Set<number>();
    private pendingTap: { pointerId: number; x: number; y: number } | null = null;

    private gestureManager: { destroy: () => void } | null = null;
    private isPinching = false;
    private pinchZoomEnabled = true;
    private pinchMoveEnabled = false;

    private initialized = false;
    private disposed = false;
    private initPromise: Promise<void>;

    constructor(canvas: HTMLCanvasElement, options: { initialLayerId?: string } = {}) {
        this.canvas = canvas;
        this.app = new PIXI.Application();
        this.app.stage.addChild(this.modelRoot);

        (window as any).PIXI = PIXI;

        const ready = Promise.all([this.configureCubism(), this.initPixi()]);
        this.initPromise = ready.then(() => {});
        this.initPromise.catch(() => {});

        const controller = this;
        this.host = {
            app: this.app,
            ready: this.initPromise,
            shared: this.shared,
            voices: this.voices,
            get hitboxesVisible() {
                return controller.hitboxesVisible;
            },
            getCanvasSize: () => this.getCanvasSize(),
            getVolume: () => this.getVolume(),
        };

        this.activeLayer = this.createLayer(options.initialLayerId, 0);
        this.state = createCombinedState(this.shared, () => this.activeLayer.state);

        window.addEventListener('resize', this.handleCanvasResize);
        window.addEventListener('pointerup', this.handleGlobalPointerUp);
        window.addEventListener('pointercancel', this.handleGlobalPointerCancel);
        canvas.addEventListener('pointerdown', this.handleCanvasPointerDown);
        void this.setupGestureManager();
    }

    private async configureCubism() {
        const { configureCubismSDK } = await import('untitled-pixi-live2d-engine/cubism');
        configureCubismSDK({ memorySizeMB: 128 });
    }

    private async initPixi() {
        const { Live2DPlugin } = await import('untitled-pixi-live2d-engine/cubism');
        PIXI.extensions.add(Live2DPlugin);

        const { GifSource } = await import('pixi.js/gif');
        this.GifSource = GifSource;

        if (!PIXI.isWebGLSupported()) {
            throw new Error(
                'WebGL is unavailable, so this model cannot be rendered. Please enable WebGL in your browser and reload.',
            );
        }
        if (this.disposed) return;

        const dpr = window.devicePixelRatio || 1;
        const { width, height } = this.getCanvasSize();
        await this.app.init({
            canvas: this.canvas,
            width,
            height,
            resolution: dpr * 2,
            autoDensity: false,
            antialias: false,
            backgroundAlpha: 0,
            preference: 'webgl',
        });
        this.initialized = true;
        if (this.disposed) {
            this.destroyApp();
            return;
        }

        this.app.ticker.add(this.tick);

        this.captionText = new PIXI.Text({
            text: '',
            style: {
                fontFamily: 'Inter, system-ui, sans-serif',
                fontSize: 20,
                fill: 0xffffff,
                stroke: { color: 0x000000, width: 4 },
                align: 'center',
                wordWrap: true,
                wordWrapWidth: width * 0.8,
            },
        });
        this.captionText.anchor.set(0.5, 1);
        this.captionText.visible = false;
        this.app.stage.addChild(this.captionText);
        this.updateCaptionLayout();

        if (typeof ResizeObserver !== 'undefined') {
            this.resizeObserver = new ResizeObserver(this.handleCanvasResize);
            this.resizeObserver.observe(this.canvas);
        }
    }

    private tick = (ticker: PIXI.Ticker) => {
        for (const layer of this.layerStack) layer.tick(ticker.deltaTime);

        if (!this.captionText) return;
        const caption = this.shared.renderCaptionsOnCanvas ? this.getCanvasCaption() : '';
        this.captionText.visible = caption !== '';
        if (caption) this.captionText.text = caption;
    };

    /**
     * Join the captions of all speaking layers
     */
    private getCanvasCaption(): string {
        const speaking = this.layerStack.filter(
            (layer) =>
                layer.visible && layer.state.caption && !(this.isCanvasCaptionSuppressed && layer === this.activeLayer),
        );
        return speaking
            .map((layer) => {
                const text = layer.state.caption!.replace(/<>/g, ' ');
                return speaking.length > 1 && layer.label ? `${layer.label}: ${text}` : text;
            })
            .join('\n');
    }

    /**
     * Layers from back to front
     */
    get layers(): readonly Live2DLayer[] {
        return this.layerStack;
    }

    get active(): Live2DLayer {
        return this.activeLayer;
    }

    get model(): Live2DModel | undefined {
        return this.activeLayer.model;
    }

    getLayer(id: string): Live2DLayer | undefined {
        return this.layerStack.find((layer) => layer.id === id);
    }

    private createLayer(id: string | undefined, index: number): Live2DLayer {
        let layerId = id;
        while (!layerId || this.getLayer(layerId)) layerId = `model-${this.nextLayerNumber++}`;

        const layer = new Live2DLayer(this.host, layerId);
        this.setLayerStack(this.layerStack.toSpliced(index, 0, layer));
        return layer;
    }

    private setLayerStack(stack: Live2DLayer[]) {
        this.layerStack = stack;
        stack.forEach((layer, index) => this.modelRoot.addChildAt(layer.container, index));
    }

    addLayer({ id, index = this.layerStack.length, activate = false }: Live2DAddLayerOptions = {}): Live2DLayer {
        const layer = this.createLayer(id, index);
        if (activate) this.setActiveLayer(layer.id);
        return layer;
    }

    async duplicateLayer(id: string, options: { id?: string; activate?: boolean } = {}): Promise<Live2DLayer | null> {
        const source = this.getLayer(id);
        const request = source?.request;
        if (!source || !request) return null;

        const snapshot = source.getSnapshot();
        const layer = this.addLayer({ index: this.layerStack.indexOf(source) + 1, ...options });
        layer.label = source.label;
        if (await layer.load(request)) layer.applySnapshot({ ...snapshot, offsetX: snapshot.offsetX + 40 });
        return layer;
    }

    removeLayer(id: string): boolean {
        const layer = this.getLayer(id);
        if (this.disposed || !layer || this.layerStack.length <= 1) return false;

        const index = this.layerStack.indexOf(layer);
        const remaining = this.layerStack.filter((other) => other !== layer);
        if (this.activeLayer === layer) {
            this.endDrag();
            this.activeLayer = remaining[Math.max(0, index - 1)];
        }
        layer.destroy();
        this.setLayerStack(remaining);
        return true;
    }

    moveLayer(id: string, index: number) {
        const layer = this.getLayer(id);
        if (!layer) return;
        const others = this.layerStack.filter((other) => other !== layer);
        this.setLayerStack(others.toSpliced(index, 0, layer));
    }

    /**
     * Restack layers to match ids listed from back to front
     */
    setLayerOrder(ids: string[]) {
        const rank = (layer: Live2DLayer) => {
            const index = ids.indexOf(layer.id);
            return index < 0 ? ids.length : index;
        };
        const sorted = this.layerStack.toSorted((a, b) => rank(a) - rank(b));
        if (sorted.some((layer, index) => layer !== this.layerStack[index])) this.setLayerStack(sorted);
    }

    setActiveLayer(id: string) {
        const layer = this.getLayer(id);
        if (!layer || layer === this.activeLayer) return;
        this.activeLayer.highlightPart(null);
        this.endDrag();
        this.activeLayer = layer;
    }

    setLayerVisible(id: string, visible: boolean) {
        this.getLayer(id)?.setVisible(visible);
    }

    private toCanvasPoint(clientX: number, clientY: number) {
        const rect = this.canvas.getBoundingClientRect();
        return { x: clientX - rect.left, y: clientY - rect.top };
    }

    /**
     * Find the layer to select at a canvas point
     */
    private pickLayer(x: number, y: number): Live2DLayer | undefined {
        const frontToBack = this.layerStack.toReversed();
        return (
            frontToBack.find((layer) => layer.hitTest(x, y)) ??
            [this.activeLayer, ...frontToBack].find((layer) => layer.containsPoint(x, y))
        );
    }

    private selectLayerAt(clientX: number, clientY: number) {
        const { x, y } = this.toCanvasPoint(clientX, clientY);
        const layer = this.pickLayer(x, y);
        if (!layer || layer === this.activeLayer) return;
        this.setActiveLayer(layer.id);
        this.onLayerSelected?.(layer.id);
    }

    private tapAt(clientX: number, clientY: number) {
        const { x, y } = this.toCanvasPoint(clientX, clientY);
        const layer = this.layerStack.toReversed().find((candidate) => candidate.hitTest(x, y));
        layer?.model?.tap(x, y);
    }

    private handleCanvasPointerDown = (event: PointerEvent) => {
        this.pressedPointers.add(event.pointerId);
        const isSinglePress = this.pressedPointers.size === 1 && event.button === 0;
        this.pendingTap = isSinglePress ? { pointerId: event.pointerId, x: event.clientX, y: event.clientY } : null;
    };

    private handleGlobalPointerUp = (event: PointerEvent) => {
        this.pressedPointers.delete(event.pointerId);
        if (!this.shared.isAlwaysFocus) this.layerStack.forEach((layer) => layer.resetFocus());

        const tap = this.pendingTap;
        if (tap?.pointerId !== event.pointerId) return;
        this.pendingTap = null;
        if (Math.hypot(event.clientX - tap.x, event.clientY - tap.y) > TAP_MAX_TRAVEL) return;
        this.tapAt(event.clientX, event.clientY);
    };

    private handleGlobalPointerCancel = (event: PointerEvent) => {
        this.pressedPointers.delete(event.pointerId);
        if (this.pendingTap?.pointerId === event.pointerId) this.pendingTap = null;
    };

    private handleGlobalPointerMove = (event: PointerEvent) => {
        this.focusAt(event.clientX, event.clientY);
    };

    private handleGlobalTouchMove = (event: TouchEvent) => {
        const touch = event.touches[0];
        if (touch) this.focusAt(touch.clientX, touch.clientY);
    };

    private focusAt(clientX: number, clientY: number) {
        if (this.isDragging || this.isPinching) return;
        const { x, y } = this.toCanvasPoint(clientX, clientY);
        for (const layer of this.layerStack) layer.focusAt(x, y);
    }

    private async setupGestureManager() {
        try {
            const interact = (await import('interactjs')).default;
            if (this.disposed) return;

            let startScale = 1;
            let midpoint = { x: 0, y: 0 };

            interact(this.canvas)
                .gesturable({})
                .on('gesturestart', (event: any) => {
                    if (!this.pinchZoomEnabled) {
                        event.preventDefault();
                        return;
                    }
                    this.pendingTap = null;
                    this.endDrag();
                    this.selectLayerAt(event.clientX, event.clientY);
                    this.isPinching = true;
                    startScale = Math.pow(ZOOM_BASE, this.getCurrentZoom());
                    midpoint = { x: event.clientX, y: event.clientY };
                })
                .on('gesturemove', (event: any) => {
                    const model = this.model;
                    if (!model || !this.pinchZoomEnabled || !this.isPinching) return;

                    if (this.pinchMoveEnabled) {
                        model.position.x += event.clientX - midpoint.x;
                        model.position.y += event.clientY - midpoint.y;
                    }
                    midpoint = { x: event.clientX, y: event.clientY };

                    const zoom = Math.log(startScale * event.scale) / Math.log(ZOOM_BASE);
                    const { x, y } = this.toCanvasPoint(event.clientX, event.clientY);
                    this.zoomAtPoint(zoom, x, y);
                })
                .on('gestureend', () => {
                    this.isPinching = false;
                });

            this.gestureManager = { destroy: () => interact(this.canvas).unset() };
        } catch (err) {}
    }

    private getCanvasSize() {
        const rect = this.canvas.getBoundingClientRect();
        return {
            width: Math.max(1, rect.width || this.canvas.clientWidth),
            height: Math.max(1, rect.height || this.canvas.clientHeight),
        };
    }

    private handleCanvasResize = () => {
        if (this.resizeFrame !== null) return;
        this.resizeFrame = requestAnimationFrame(() => {
            this.resizeFrame = null;
            if (!this.app.renderer) return;

            const { width, height } = this.getCanvasSize();
            if (width === this.app.screen.width && height === this.app.screen.height) return;

            this.app.renderer.resize(width, height);
            this.updateCaptionLayout();
            this.placeBackground();
            this.applyBackgroundTransform();
            if (this.autoFitOnResize) {
                if (this.layerStack.length === 1) this.fitModelToScreen();
                else this.layerStack.forEach((layer) => layer.refit());
            }
            this.app.render();
        });
    };

    public setAutoFitOnResize(enabled: boolean) {
        this.autoFitOnResize = enabled;
    }

    private updateCaptionLayout() {
        if (!this.captionText) return;

        const availableWidth = Math.max(0, this.app.screen.width - this.captionInsets.left - this.captionInsets.right);
        this.captionText.style.wordWrapWidth = availableWidth * 0.8;
        this.captionText.position.set(
            this.captionInsets.left + availableWidth / 2,
            this.app.screen.height - this.captionInsets.bottom - 40,
        );
    }

    public setCaptionInsets(left: number, right: number, bottom: number = 0) {
        this.captionInsets = { left, right, bottom };
        this.updateCaptionLayout();
    }

    /**
     * Leave the active layer's caption off the canvas
     */
    public setCanvasCaptionSuppressed(suppressed: boolean) {
        this.isCanvasCaptionSuppressed = suppressed;
    }

    async loadCharacter(
        entry: Live2DCharacterEntry,
        variant: string = 'normal',
        motionData?: MotionDataMap,
        voiceData?: VoiceDataMap,
        shouldResetZoom: boolean = true,
        assetBaseUrl: string = '/assets',
        normalVoiceData?: VoiceDataMap,
    ): Promise<boolean> {
        return this.activeLayer.load({
            entry,
            variant,
            motionData,
            voiceData,
            normalVoiceData,
            assetBaseUrl,
            resetZoom: shouldResetZoom,
        });
    }

    private bgTransform = { x: 0, y: 0, scale: 1 };
    private bgRequest = 0;
    private isBgLoading = false;
    private bgUnload: Promise<unknown> = Promise.resolve();
    private bgAutoFit = false;
    private bgCover = false;
    private bgPlaced = false;
    private bgPlacement: { x?: number; y?: number; scale?: number } = {};

    /**
     * Show an image or video or Cubism model behind the models.
     * Blob URLs of videos need `video` set because they have no file extension
     */
    public async setBackground(
        url: string | null,
        options: { frame?: Live2DBackgroundFrame; video?: boolean } = {},
    ): Promise<boolean> {
        const request = ++this.bgRequest;
        this.isBgLoading = !!url;
        await this.initPromise;
        await this.bgUnload;
        if (this.disposed || request !== this.bgRequest) return false;

        if (!url) {
            this.removeBackground();
            return true;
        }

        try {
            const isModel = isLive2DBackground(url);
            const isVideo = !isModel && (options.video || isVideoBackground(url));
            const { node, width, height } = isModel
                ? await loadLive2DBackground(url, options.frame ?? { x: 0, y: 0, width: 1, height: 1 })
                : isVideo
                  ? await this.loadVideoBackground(url, options.frame)
                  : await this.loadImageBackground(url, options.frame);
            if (request !== this.bgRequest || this.disposed) {
                node.destroy({ children: true });
                return false;
            }

            this.isBgLoading = false;
            this.removeBackground(url);
            this.bgSprite = node;
            this.bgSize = { width, height };
            this.bgUrl = isModel || isVideo ? null : url;
            this.placeBackground();
            this.applyBackgroundTransform();

            this.app.stage.addChildAt(node, 0);
            return true;
        } catch (err) {
            if (request === this.bgRequest && !this.disposed) {
                console.warn(`[gfl] Background failed to load: ${url}`, err);
                this.isBgLoading = false;
                this.removeBackground();
            }
            return false;
        }
    }

    /**
     * Remove the background and unload its image unless `nextUrl` reuses it
     */
    private removeBackground(nextUrl?: string) {
        if (this.bgSprite) {
            this.app.stage.removeChild(this.bgSprite);
            this.bgSprite.destroy({ children: true });
            this.bgSprite = null;
        }
        if (this.bgUrl && this.bgUrl !== nextUrl) {
            this.bgUnload = PIXI.Assets.unload(this.bgUrl).catch(() => {});
        }
        this.bgUrl = null;
    }

    private async loadImageBackground(url: string, frame?: Live2DBackgroundFrame): Promise<LoadedBackground> {
        const resource = await PIXI.Assets.load(url);
        const { GifSprite } = await import('pixi.js/gif');

        let node: PIXI.Sprite;
        if (this.GifSource && resource instanceof this.GifSource) {
            node = new GifSprite({ source: resource });
        } else {
            node = new PIXI.Sprite(frame ? this.cropTexture(resource.source, frame) : resource);
        }
        node.anchor.set(0.5);
        return { node, width: node.texture.width, height: node.texture.height };
    }

    private async loadVideoBackground(url: string, frame?: Live2DBackgroundFrame): Promise<LoadedBackground> {
        const video = await loadVideo(url);
        const source = new PIXI.VideoSource({ resource: video, autoLoad: false });
        await source.load();

        const texture = frame ? this.cropTexture(source, frame) : new PIXI.Texture({ source });
        const node = new PIXI.Sprite(texture);
        node.anchor.set(0.5);
        const stopResuming = keepPlaying(video);
        node.once('destroyed', () => {
            stopResuming();
            texture.destroy(true);
        });
        return { node, width: texture.width, height: texture.height };
    }

    private cropTexture(source: PIXI.TextureSource, frame: Live2DBackgroundFrame): PIXI.Texture {
        const region = new PIXI.Rectangle(
            frame.x * source.width,
            frame.y * source.height,
            frame.width * source.width,
            frame.height * source.height,
        );
        return new PIXI.Texture({ source, frame: region });
    }

    public updateBackground(x: number, y: number, scale: number) {
        this.bgTransform = { x, y, scale };
        this.applyBackgroundTransform();
    }

    public setBackgroundPlacement(placement: Live2DBackgroundPlacement) {
        this.bgAutoFit = placement.auto !== false;
        this.bgCover = placement.cover === true;
        this.bgPlacement = placement;
        this.bgPlaced = true;
        if (this.bgSprite) {
            this.placeBackground();
            this.applyBackgroundTransform();
        }
    }

    private placeBackground() {
        if (!this.bgSprite || !this.bgPlaced || this.isBgLoading) return;

        const requested = this.bgPlacement.scale;
        const scale = requested !== undefined && requested > 0 ? requested : 1;

        this.bgTransform = {
            x: this.bgPlacement.x ?? 0,
            y: this.bgPlacement.y ?? 0,
            scale: this.bgAutoFit ? this.fitScale() * scale : scale,
        };
    }

    private fitScale() {
        const { width, height } = this.bgSize;
        if (!width || !height) return 1;

        const pick = this.bgCover ? Math.max : Math.min;
        return pick(this.app.screen.width / width, this.app.screen.height / height);
    }

    private applyBackgroundTransform() {
        if (!this.bgSprite || this.isBgLoading) return;

        const { x, y, scale } = this.bgTransform;
        this.bgSprite.position.set(this.app.screen.width / 2 + x, this.app.screen.height / 2 + y);
        this.bgSprite.scale.set(scale);
    }

    setPinchZoomEnabled(enabled: boolean) {
        this.pinchZoomEnabled = enabled;
    }

    setPinchMoveEnabled(enabled: boolean) {
        this.pinchMoveEnabled = enabled;
    }

    /**
     * Begin dragging the active model or the one under the pointer when forced
     */
    startDrag(x: number, y: number, force: boolean = false) {
        if (force) this.selectLayerAt(x, y);
        const model = this.model;
        if (!model || !this.activeLayer.visible) return;

        this.dragStart = { x, y };
        this.modelStart = { x: model.position.x, y: model.position.y };

        if (force || this.shared.isMoveMode) {
            this.isDragging = true;
            this.isForcedDrag = force;
        }
    }

    handleDrag(x: number, y: number) {
        if (this.isPinching) return;
        if (this.isDragging && (this.shared.isMoveMode || this.isForcedDrag)) {
            this.model?.position.set(
                this.modelStart.x + x - this.dragStart.x,
                this.modelStart.y + y - this.dragStart.y,
            );
        } else {
            this.focusAt(x, y);
        }
    }

    endDrag() {
        this.isDragging = false;
        this.isForcedDrag = false;
    }

    get isCurrentlyDragging(): boolean {
        return this.isDragging;
    }

    setMoveMode(enabled: boolean) {
        this.shared.isMoveMode = enabled;
    }

    async toggleHitboxDebug(enable: boolean) {
        this.hitboxesVisible = enable;
        for (const layer of this.layerStack) layer.toggleHitboxes(enable);
    }

    setFollowParameters(enabled: boolean) {
        this.shared.followParameterValues = enabled;
    }

    setFocusWeight(weight: number) {
        this.shared.focusWeight = weight;
    }

    getVolume(): number {
        return this.shared.muted ? 0 : this.shared.volume;
    }

    setVolume(volume: number) {
        this.shared.volume = Math.max(0, Math.min(1, volume));
        this.layerStack.forEach((layer) => layer.applyVolume());
    }

    setMuted(muted: boolean) {
        this.shared.muted = muted;
        this.layerStack.forEach((layer) => layer.applyVolume());
    }

    setAlwaysFocus(enabled: boolean) {
        this.shared.isAlwaysFocus = enabled;
        if (enabled) {
            window.addEventListener('pointermove', this.handleGlobalPointerMove);
            window.addEventListener('touchmove', this.handleGlobalTouchMove, { passive: true });
        } else {
            this.removeFocusListeners();
            this.layerStack.forEach((layer) => layer.resetFocus());
        }
    }

    private removeFocusListeners() {
        window.removeEventListener('pointermove', this.handleGlobalPointerMove);
        window.removeEventListener('touchmove', this.handleGlobalTouchMove);
    }

    getMotionGroups(): string[] {
        return this.activeLayer.getMotionGroups();
    }

    getMotionCountForGroup(groupName: string): number {
        return this.activeLayer.getMotionCountForGroup(groupName);
    }

    getMotionVariants(groupName: string): Live2DMotionVariant[] {
        return this.activeLayer.getMotionVariants(groupName);
    }

    playMotionGroup(groupName: string, index?: number): Promise<void> {
        return this.activeLayer.playMotionGroup(groupName, index);
    }

    stopAllMotions() {
        this.activeLayer.stopAllMotions();
    }

    pauseMotions() {
        this.activeLayer.pauseMotions();
    }

    resumeMotions() {
        this.activeLayer.resumeMotions();
    }

    playAudioOnly(motionId: number): Promise<void> {
        return this.activeLayer.playAudioOnly(motionId);
    }

    getUnmappedVoicelines(): Live2DUnmappedVoiceline[] {
        return this.activeLayer.getUnmappedVoicelines();
    }

    setForceLipSync(enabled: boolean) {
        this.activeLayer.setForceLipSync(enabled);
    }

    fitModelToScreen(displacement?: Live2DFitDisplacement) {
        this.activeLayer.fitModelToScreen(displacement);
    }

    applyPlacement(placement: Live2DModelPlacement) {
        this.activeLayer.applyPlacement(placement);
    }

    setZoom(multiplier: number, options?: Live2DZoomOptions) {
        this.activeLayer.setZoom(multiplier, options);
    }

    zoomAtPoint(multiplier: number, x: number, y: number) {
        this.activeLayer.zoomAtPoint(multiplier, x, y);
    }

    getCurrentZoom(): number {
        return this.activeLayer.getCurrentZoom();
    }

    resetZoom() {
        this.activeLayer.resetZoom();
    }

    getAvailableParameters(): Live2DAvailableParameter[] {
        return this.activeLayer.getAvailableParameters();
    }

    refreshParametersState() {
        this.activeLayer.refreshParametersState();
    }

    setParameterValue(paramName: string, value: number) {
        this.activeLayer.setParameterValue(paramName, value);
    }

    releaseParameter(index: number) {
        this.activeLayer.releaseParameter(index);
    }

    releaseAllParameters() {
        this.activeLayer.releaseAllParameters();
    }

    setFrozen(frozen: boolean) {
        this.activeLayer.setFrozen(frozen);
    }

    refreshPartsState(): Live2DPartState[] {
        return this.activeLayer.refreshPartsState();
    }

    setPartOpacity(id: string, opacity: number) {
        this.activeLayer.setPartOpacity(id, opacity);
    }

    resetPartOpacities() {
        this.activeLayer.resetPartOpacities();
    }

    highlightPart(id: string | null) {
        this.activeLayer.highlightPart(id);
    }

    clearPartHighlight() {
        this.activeLayer.highlightPart(null);
    }

    private destroyApp() {
        try {
            this.app.destroy(false, { children: true });
        } catch (e) {}
    }

    cleanup() {
        if (this.disposed) return;
        this.disposed = true;

        window.removeEventListener('resize', this.handleCanvasResize);
        window.removeEventListener('pointerup', this.handleGlobalPointerUp);
        window.removeEventListener('pointercancel', this.handleGlobalPointerCancel);
        this.canvas.removeEventListener('pointerdown', this.handleCanvasPointerDown);
        this.removeFocusListeners();
        this.resizeObserver?.disconnect();
        this.resizeObserver = null;
        if (this.resizeFrame !== null) cancelAnimationFrame(this.resizeFrame);
        this.resizeFrame = null;
        this.gestureManager?.destroy();
        this.gestureManager = null;
        this.onLayerSelected = null;

        for (const layer of this.layerStack) layer.destroy();
        if (this.initialized) this.destroyApp();
    }
}
