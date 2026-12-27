<script lang="ts">
    import { Spring } from 'svelte/motion';

    let {
        isBgMoveMode = $bindable(false),
        zoom = $bindable(0),
        hasImage = $bindable(false),
        backgroundImage = $bindable(''),
        bgX = $bindable(0),
        bgY = $bindable(0),
        bgScale = $bindable(1),
    } = $props<{
        isBgMoveMode: boolean;
        zoom?: number;
        hasImage?: boolean;
        backgroundImage?: string;
        bgX?: number;
        bgY?: number;
        bgScale?: number;
    }>();

    let bgBaseScale = $state(1);
    let isDraggingBg = $state(false);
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
    }

    export function clear() {
        backgroundImage = '';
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

    function fitAndSet(src: string, placement?: BackgroundPlacement) {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => {
            backgroundImage = src;

            if (placement?.auto === false) {
                bgBaseScale = 1;
            } else {
                const scaleW = window.innerWidth / img.width;
                const scaleH = window.innerHeight / img.height;
                bgBaseScale = Math.min(scaleW, scaleH);
            }

            const scale = placement?.scale;
            setZoom(scale !== undefined && scale > 0 ? scaleToZoom(scale) : 0);
            bgX = placement?.x ?? 0;
            bgY = placement?.y ?? 0;
        };
        img.src = src;
    }

    export function setBackgroundUrl(url: string, placement?: BackgroundPlacement) {
        if (url) fitAndSet(url, placement);
    }

    export function loadAndSetBackgroundImage(blob: Blob) {
        if (!SUPPORTED_IMAGE_TYPES.includes(blob.type)) return;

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
            loadAndSetBackgroundImage(file);
        }
    }

    async function handleWindowPaste(e: ClipboardEvent) {
        if (!e.clipboardData) return;

        const items = e.clipboardData.items;
        for (let i = 0; i < items.length; i++) {
            if (items[i].type.indexOf('image') !== -1) {
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                const blob = items[i].getAsFile();
                if (blob) {
                    loadAndSetBackgroundImage(blob);
                    return;
                }
            }
        }

        const text = e.clipboardData.getData('text');
        if (text && (text.startsWith('http://') || text.startsWith('https://'))) {
            if (/\.(jpg|jpeg|png|webp|gif)$/i.test(text)) {
                try {
                    const resp = await fetch(text);
                    const blob = await resp.blob();
                    if (blob.type.startsWith('image/')) {
                        loadAndSetBackgroundImage(blob);
                    }
                } catch (err) {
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
        if (!backgroundImage) return;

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
        if (!backgroundImage) return;

        if (isBgMoveMode) {
            e.preventDefault();
            const delta = e.deltaY < 0 ? 0.5 : -0.5;
            setZoom(zoomSpring.current + delta);
        }
    }
</script>

<svelte:window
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
