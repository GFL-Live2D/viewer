<script lang="ts" module>
    export type BackgroundStatus = 'idle' | 'loading' | 'error';
</script>

<script lang="ts">
    import { onDestroy } from 'svelte';
    import { ImageOff, X } from '@lucide/svelte';
    import PanelIconButton from '#lib/components/PanelIconButton.svelte';
    import * as Alert from '#lib/components/ui/alert/index.ts';
    import { findBackground, isBackgroundId, type BackgroundPreset } from '#lib/backgrounds.ts';
    import type { Live2DBackgroundFrame } from '#lib/live2d/types.ts';
    import { isVideoBackground, loadVideo, releaseVideo } from '#lib/live2d/videoBackground.ts';
    import { Spring } from 'svelte/motion';

    let {
        isBgMoveMode = $bindable(false),
        zoom = $bindable(0),
        hasImage = $bindable(false),
        backgroundImage = $bindable(''),
        bgX = $bindable(0),
        bgY = $bindable(0),
        bgScale = $bindable(1),
        isVideo = $bindable(false),
        frame = $bindable(),
        presetId = $bindable(''),
        status = $bindable('idle'),
        hideUI = false,
        onReset,
    }: {
        isBgMoveMode: boolean;
        zoom?: number;
        hasImage?: boolean;
        backgroundImage?: string;
        bgX?: number;
        bgY?: number;
        bgScale?: number;
        frame?: Live2DBackgroundFrame;
        presetId?: string;
        status?: BackgroundStatus;
        isVideo?: boolean;
        hideUI?: boolean;
        onReset?: () => void;
    } = $props();

    let viewportWidth = $state(0);
    let viewportHeight = $state(0);
    let fit = $state.raw<{ width: number; height: number; cover: boolean } | null>(null);
    let bgBaseScale = $derived.by(() => {
        if (!fit || !viewportWidth || !viewportHeight) return 1;
        const pick = fit.cover ? Math.max : Math.min;
        return pick(viewportWidth / fit.width, viewportHeight / fit.height);
    });
    let isDraggingBg = $state(false);
    let request = 0;
    let errorMessage = $state('');
    let presetName = '';
    const zoomSpring = new Spring(zoom, {
        stiffness: 0.1,
        damping: 0.8,
    });

    $effect(() => {
        bgScale = bgBaseScale * Math.pow(1.1, zoomSpring.current);
    });

    $effect(() => {
        hasImage = !!backgroundImage;
    });

    export function setZoom(value: number, options?: { smooth?: boolean }) {
        const clamped = Math.max(-20, Math.min(20, value));
        zoom = clamped;
        void zoomSpring.set(clamped, { instant: !options?.smooth });
    }

    export function getCurrentZoom() {
        return zoomSpring.current;
    }

    export function reset() {
        bgX = 0;
        bgY = 0;
        setZoom(0);
        onReset?.();
    }

    export function clear() {
        request += 1;
        useSource('');
        frame = undefined;
        presetId = '';
        status = 'idle';
        reset();
    }

    function handleDragOver(e: DragEvent) {
        e.preventDefault();
        if (e.dataTransfer) e.dataTransfer.dropEffect = 'copy';
    }

    const SUPPORTED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'image/gif'];

    type BackgroundPlacement = { x?: number; y?: number; scale?: number; auto?: boolean };

    function scaleToZoom(scale: number) {
        return Math.log(scale) / Math.log(1.1);
    }

    /** Switch the background source and free the previous blob URL */
    function useSource(src: string, video = false) {
        if (backgroundImage !== src) releaseUrl(backgroundImage);
        backgroundImage = src;
        isVideo = video;
    }

    function releaseUrl(url: string) {
        if (url.startsWith('blob:')) URL.revokeObjectURL(url);
    }

    onDestroy(() => releaseUrl(backgroundImage));

    const ERROR_VISIBLE_MS = 8000;

    $effect(() => {
        if (status !== 'error') return;
        const timer = setTimeout(dismissError, ERROR_VISIBLE_MS);
        return () => clearTimeout(timer);
    });

    function reportError(message: string) {
        errorMessage = message;
        status = 'error';
    }

    function dismissError() {
        if (status === 'error') status = 'idle';
    }

    function describeFailure(src: string) {
        return src.startsWith('blob:') || src.startsWith('data:')
            ? 'Could not open that file. This browser may not support its format.'
            : 'Could not load that background. Check the link, and that its host allows cross-origin requests.';
    }

    function show(src: string, width: number, height: number, placement?: BackgroundPlacement, cover = false) {
        useSource(src);
        place(width, height, placement, cover);
    }

    function place(width: number, height: number, placement?: BackgroundPlacement, cover = false) {
        fit = placement?.auto === false ? null : { width, height, cover };

        const scale = placement?.scale;
        setZoom(scale !== undefined && scale > 0 ? scaleToZoom(scale) : 0);
        bgX = placement?.x ?? 0;
        bgY = placement?.y ?? 0;
    }

    function fitAndSet(src: string, placement?: BackgroundPlacement) {
        const current = ++request;
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => {
            if (current !== request) return;
            frame = undefined;
            presetId = '';
            show(src, img.width, img.height, placement);
        };
        img.onerror = () => {
            if (current === request) reportError(describeFailure(src));
        };
        img.src = src;
    }

    async function fitAndSetVideo(src: string, placement?: BackgroundPlacement) {
        const current = ++request;
        try {
            const video = await loadVideo(src);
            const { videoWidth, videoHeight } = video;
            releaseVideo(video);
            if (current !== request) return releaseUrl(src);

            frame = undefined;
            presetId = '';
            useSource(src, true);
            place(videoWidth, videoHeight, placement);
        } catch {
            releaseUrl(src);
            if (current === request) reportError(describeFailure(src));
        }
    }

    export function setPreset(preset: BackgroundPreset, placement?: BackgroundPlacement) {
        request += 1;
        frame = preset.frame;
        presetId = preset.id;
        presetName = preset.name;
        const { width, height } = preset.size;
        show(preset.url, width * preset.frame.width, height * preset.frame.height, placement, true);
    }

    async function findAndSetPreset(id: string, placement?: BackgroundPlacement) {
        const current = ++request;
        try {
            const preset = await findBackground(id);
            if (current === request) setPreset(preset, placement);
        } catch {
            if (current === request) reportError(`Could not find background "${id}" on the asset host.`);
        }
    }

    export function setBackgroundUrl(url: string, placement?: BackgroundPlacement) {
        if (!url) return;
        if (isBackgroundId(url)) void findAndSetPreset(url, placement);
        else if (isVideoBackground(url)) void fitAndSetVideo(url, placement);
        else fitAndSet(url, placement);
    }

    /** Drop a background the renderer could not load */
    export function fail() {
        const message = presetId
            ? `Could not load background "${presetName}". It may be missing from the asset host.`
            : describeFailure(backgroundImage);
        clear();
        reportError(message);
    }

    function isOverPicker(e: Event) {
        return e.target instanceof Element && !!e.target.closest('.interactive');
    }

    export function loadAndSetBackgroundFile(blob: Blob) {
        if (blob.type.startsWith('video/')) {
            void fitAndSetVideo(URL.createObjectURL(blob));
            return;
        }
        if (!SUPPORTED_IMAGE_TYPES.includes(blob.type)) {
            reportError('That file type is not supported as a background.');
            return;
        }

        const reader = new FileReader();
        reader.onload = (evt) => {
            if (typeof evt.target?.result === 'string') {
                fitAndSet(evt.target.result as string);
            }
        };
        reader.readAsDataURL(blob);
    }

    function handleDrop(e: DragEvent) {
        e.preventDefault();
        if (e.dataTransfer?.files?.length) {
            const file = e.dataTransfer.files[0];
            loadAndSetBackgroundFile(file);
        }
    }

    async function handleWindowPaste(e: ClipboardEvent) {
        if (!e.clipboardData) return;

        const items = e.clipboardData.items;
        for (let i = 0; i < items.length; i++) {
            if (/^(image|video)\//.test(items[i].type)) {
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                const blob = items[i].getAsFile();
                if (blob) {
                    loadAndSetBackgroundFile(blob);
                    return;
                }
            }
        }

        const text = e.clipboardData.getData('text');
        if (text && (text.startsWith('http://') || text.startsWith('https://'))) {
            if (isVideoBackground(text)) {
                void fitAndSetVideo(text);
            } else if (/\.(jpg|jpeg|png|webp|gif)$/i.test(text)) {
                try {
                    const resp = await fetch(text);
                    const blob = await resp.blob();
                    if (blob.type.startsWith('image/')) {
                        loadAndSetBackgroundFile(blob);
                    }
                } catch {
                    reportError(describeFailure(text));
                }
            }
        }
    }

    function handleKeydown(e: KeyboardEvent) {
        if (!backgroundImage) return;
        if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

        switch (e.key) {
            case '0':
                reset();
                break;
        }
    }

    function handleWindowMouseDown(e: MouseEvent) {
        if (!backgroundImage || isOverPicker(e)) return;

        if (e.button === 2 || (e.button === 0 && isBgMoveMode)) {
            isDraggingBg = true;
        }
    }

    function handleWindowMouseMove(e: MouseEvent) {
        if (isDraggingBg) {
            bgX += e.movementX;
            bgY += e.movementY;
        }
    }

    function handleWindowMouseUp() {
        if (isDraggingBg) {
            isDraggingBg = false;
        }
    }

    $effect(() => {
        const opts = { passive: false };
        window.addEventListener('touchstart', handleWindowTouchStart, opts);
        window.addEventListener('touchmove', handleWindowTouchMove, opts);
        window.addEventListener('touchend', handleWindowTouchEnd);

        return () => {
            window.removeEventListener('touchstart', handleWindowTouchStart, opts as any);
            window.removeEventListener('touchmove', handleWindowTouchMove, opts as any);
            window.removeEventListener('touchend', handleWindowTouchEnd);
        };
    });

    let touchStartX = 0;
    let touchStartY = 0;
    let pinchStartDistance = 0;
    let pinchStartZoom = 0;

    function getTouchDistance(touches: TouchList) {
        const dx = touches[1].clientX - touches[0].clientX;
        const dy = touches[1].clientY - touches[0].clientY;
        return Math.hypot(dx, dy);
    }

    function handleWindowTouchStart(e: TouchEvent) {
        if (!backgroundImage) return;

        const target = e.target as HTMLElement;
        if (target.closest('button, a, input, textarea, [role="button"], .interactive')) {
            return;
        }

        if (isBgMoveMode && e.touches.length === 2) {
            if (e.cancelable) e.preventDefault();
            isDraggingBg = false;
            pinchStartDistance = getTouchDistance(e.touches);
            pinchStartZoom = zoomSpring.current;
            return;
        }

        if (isBgMoveMode && e.touches.length === 1) {
            if (e.cancelable) e.preventDefault();
            isDraggingBg = true;
            touchStartX = e.touches[0].clientX;
            touchStartY = e.touches[0].clientY;
        }
    }

    function handleWindowTouchMove(e: TouchEvent) {
        if (isBgMoveMode && e.touches.length === 2 && pinchStartDistance > 0) {
            if (e.cancelable) e.preventDefault();
            const scale = getTouchDistance(e.touches) / pinchStartDistance;
            const targetZoom = pinchStartZoom + Math.log(scale) / Math.log(1.1);
            setZoom(targetZoom);
            return;
        }

        if (isDraggingBg && e.touches.length > 0) {
            if (e.cancelable) e.preventDefault();
            const clientX = e.touches[0].clientX;
            const clientY = e.touches[0].clientY;

            const dx = clientX - touchStartX;
            const dy = clientY - touchStartY;

            bgX += dx;
            bgY += dy;

            touchStartX = clientX;
            touchStartY = clientY;
        }
    }

    function handleWindowTouchEnd(e: TouchEvent) {
        if (e.touches.length < 2) {
            pinchStartDistance = 0;
        }

        if (isBgMoveMode && e.touches.length === 1) {
            isDraggingBg = true;
            touchStartX = e.touches[0].clientX;
            touchStartY = e.touches[0].clientY;
        } else if (e.touches.length === 0) {
            isDraggingBg = false;
        }
    }

    function handleContextMenu(e: MouseEvent) {
        if (isDraggingBg || isBgMoveMode) {
            e.preventDefault();
        }
    }

    function handleWindowWheel(e: WheelEvent) {
        if (!backgroundImage || isOverPicker(e)) return;

        if (isBgMoveMode) {
            e.preventDefault();
            const delta = e.deltaY < 0 ? 0.5 : -0.5;
            setZoom(zoomSpring.current + delta);
        }
    }
</script>

<svelte:window
    bind:innerWidth={viewportWidth}
    bind:innerHeight={viewportHeight}
    ondragover={handleDragOver}
    ondrop={handleDrop}
    onkeydown={handleKeydown}
    onmousedown={handleWindowMouseDown}
    onmousemove={handleWindowMouseMove}
    onmouseup={handleWindowMouseUp}
    oncontextmenu={handleContextMenu}
    onwheel={handleWindowWheel}
    onpaste={handleWindowPaste}
/>

{#if status === 'error' && !hideUI}
    <Alert.Root
        class="interactive fixed top-4 left-1/2 z-60 w-max max-w-[min(28rem,calc(100vw-2rem))] -translate-x-1/2 shadow-lg"
    >
        <ImageOff />
        <Alert.Description>{errorMessage}</Alert.Description>
        <PanelIconButton onclick={dismissError} title="Dismiss" aria-label="Dismiss background error">
            <X class="h-4 w-4" />
        </PanelIconButton>
    </Alert.Root>
{/if}
