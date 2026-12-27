<script lang="ts">
    import { Live2DController, ModelLoadingState, ZOOM_MIN, ZOOM_MAX } from '$lib/live2d/Live2DController.svelte';
    import CanvasOverlay from '$lib/components/CanvasOverlay.svelte';
    import ErrorOverlay from '$lib/components/ErrorOverlay.svelte';

    let {
        characterEntry,
        variant,
        motionData = undefined,
        voiceData = undefined,
        normalVoiceData = undefined,
        assetBaseUrl = '/assets',
        overlayInsets = { left: null, right: null, bottom: null },
        controller = $bindable<Live2DController | undefined>(),
        canvas = $bindable<HTMLCanvasElement | undefined>(),
        isBgMoveMode = false,
        isInitializing = false,
        displayOnly = false,
        transparent = false,
    } = $props();

    const activePointers = new Map<number, { x: number; y: number }>();

    let lastLoadedSignature = '';

    let awaitingData = $derived(!!characterEntry && !!variant && !motionData);

    $effect(() => {
        if (controller && characterEntry && variant && motionData) {
            const signature = `${characterEntry.id}-${variant}`;
            if (signature !== lastLoadedSignature) {
                lastLoadedSignature = signature;
                load();
            }
        }
    });

    $effect(() => {
        controller?.setPinchZoomEnabled(!isBgMoveMode);
    });

    $effect(() => {
        if (controller && controller.state.loading === ModelLoadingState.READY) {
            controller.toggleHitboxDebug(controller.state.showHitboxDebug);
        }
    });

    $effect(() => {
        if (controller && controller.state.loading === ModelLoadingState.READY) {
            const alwaysFocus = controller.state.isAlwaysFocus ?? false;
            controller.setAlwaysFocus(alwaysFocus);
        }
    });

    async function load(shouldResetZoom: boolean = true) {
        if (!controller || !characterEntry) return;
        await controller.loadCharacter(
            characterEntry,
            variant,
            motionData,
            voiceData,
            shouldResetZoom,
            assetBaseUrl,
            normalVoiceData,
        );
    }

    function getMidpoint(pointers: Map<number, { x: number; y: number }>) {
        if (pointers.size === 0) return { x: 0, y: 0 };
        let x = 0,
            y = 0;
        pointers.forEach((p) => {
            x += p.x;
            y += p.y;
        });
        return { x: x / pointers.size, y: y / pointers.size };
    }

    function onMouseDown(e: PointerEvent) {
        if (!controller) return;

        if (e.button === 1) {
            if (displayOnly) return;
            e.preventDefault();
            const wasEmpty = activePointers.size === 0;
            if (e.isPrimary) {
                activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

                if (wasEmpty) {
                    const midpoint = getMidpoint(activePointers);
                    controller.startDrag(midpoint.x, midpoint.y, true);
                }
            }
            (e.target as Element).setPointerCapture(e.pointerId);
            return;
        }

        if (e.button === 0) {
            if (isBgMoveMode) return;

            e.preventDefault();
            if (e.isPrimary) {
                const wasEmpty = activePointers.size === 0;
                activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

                if (wasEmpty) {
                    const midpoint = getMidpoint(activePointers);
                    controller.startDrag(midpoint.x, midpoint.y, false);
                }
            }
            (e.target as Element).setPointerCapture(e.pointerId);
        }
    }

    function onMouseMove(e: PointerEvent) {
        if (!controller || activePointers.size === 0) return;

        if (!activePointers.has(e.pointerId)) return;

        activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

        const pointer = activePointers.get(e.pointerId);
        if (pointer) {
            controller.handleDrag(pointer.x, pointer.y);
        }
    }

    function onMouseUp(e: PointerEvent) {
        if (!controller) return;

        if (!activePointers.has(e.pointerId)) return;

        activePointers.delete(e.pointerId);

        if (activePointers.size === 0) {
            controller.endDrag();
        }

        try {
            (e.target as Element).releasePointerCapture(e.pointerId);
        } catch (ex) {
        }
    }

    function onWheel(e: WheelEvent) {
        if (displayOnly) return;
        if (isBgMoveMode) return;
        if (!controller) return;

        e.preventDefault();
        const delta = e.deltaY < 0 ? 1 : -1;
        const newZoom = controller.getCurrentZoom() + delta;
        const rect = canvas.getBoundingClientRect();
        controller.zoomAtPoint(newZoom, e.clientX - rect.left, e.clientY - rect.top);
    }

    export const reload = (resetZoom: boolean = true) => load(resetZoom);
    export const getController = () => controller;
</script>

<canvas
    bind:this={canvas}
    class={[
        'absolute inset-0 block h-full w-full touch-none transition-opacity duration-300',
        controller?.state.loading === ModelLoadingState.READY ? 'opacity-100' : 'opacity-0',
    ]}
    onpointerdown={onMouseDown}
    onpointermove={onMouseMove}
    onpointerup={onMouseUp}
    onpointerleave={onMouseUp}
    onwheel={onWheel}
></canvas>

{#if controller?.state.loading === ModelLoadingState.LOADING || isInitializing || awaitingData}
    <CanvasOverlay
        bg={transparent ? 'bg-transparent' : 'bg-background/80'}
        leftInset={overlayInsets.left}
        rightInset={overlayInsets.right}
        bottomInset={overlayInsets.bottom}
    >
        <div class="text-center">
            <img src="/gfloading.gif" alt="" class="mx-auto mb-4 h-24 w-24" />
            <p class="text-foreground-secondary font-medium">{characterEntry?.code}</p>
            {#if isInitializing}
                <p class="text-foreground-tertiary mt-2 text-sm">Initializing model</p>
            {:else if controller.state.loadingStep}
                <p class="text-foreground-tertiary mt-2 text-sm">{controller.state.loadingStep}</p>
            {/if}
        </div>
    </CanvasOverlay>
{/if}

{#if controller?.state.loading === ModelLoadingState.ERROR}
    <ErrorOverlay
        message={controller.state.error}
        onRetry={() => reload()}
        leftInset={overlayInsets.left}
        rightInset={overlayInsets.right}
        bottomInset={overlayInsets.bottom}
    />
{/if}
