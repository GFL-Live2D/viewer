<script lang="ts">
    import { untrack } from 'svelte';
    import { Live2DController, ModelLoadingState } from '#lib/live2d/Live2DController.svelte.ts';
    import CanvasOverlay from '#lib/components/CanvasOverlay.svelte';
    import ErrorOverlay from '#lib/components/ErrorOverlay.svelte';

    let {
        controller,
        canvas = $bindable<HTMLCanvasElement | undefined>(),
        loadingLabel = '',
        isPending = false,
        onRetry,
        overlayInsets = { left: null, right: null, bottom: null },
        isBgMoveMode = false,
        displayOnly = false,
        transparent = false,
    }: {
        controller: Live2DController | undefined;
        canvas?: HTMLCanvasElement;
        loadingLabel?: string;
        isPending?: boolean;
        onRetry: () => void;
        overlayInsets?: { left: number | null; right: number | null; bottom: number | null };
        isBgMoveMode?: boolean;
        displayOnly?: boolean;
        transparent?: boolean;
    } = $props();

    const activePointers = new Set<number>();

    let hasModel = $derived(controller?.layers.some((layer) => layer.state.hasModel) ?? false);
    let isLoading = $derived(isPending || controller?.state.loading === ModelLoadingState.LOADING);

    $effect(() => {
        controller?.setPinchZoomEnabled(!isBgMoveMode);
    });

    $effect(() => {
        controller?.setPinchMoveEnabled(!displayOnly);
    });

    $effect(() => {
        const showHitboxes = controller?.state.showHitboxDebug ?? false;
        untrack(() => controller?.toggleHitboxDebug(showHitboxes));
    });

    $effect(() => {
        const alwaysFocus = controller?.state.isAlwaysFocus ?? false;
        untrack(() => controller?.setAlwaysFocus(alwaysFocus));
    });

    function onPointerDown(e: PointerEvent) {
        if (!controller) return;

        const isMiddle = e.button === 1;
        if (isMiddle ? displayOnly : e.button !== 0 || isBgMoveMode) return;

        e.preventDefault();
        if (e.isPrimary) {
            const wasEmpty = activePointers.size === 0;
            activePointers.add(e.pointerId);
            if (wasEmpty) controller.startDrag(e.clientX, e.clientY, isMiddle);
        }
        (e.target as Element).setPointerCapture(e.pointerId);
    }

    function onPointerMove(e: PointerEvent) {
        if (activePointers.has(e.pointerId)) controller?.handleDrag(e.clientX, e.clientY);
    }

    function onPointerUp(e: PointerEvent) {
        if (!activePointers.delete(e.pointerId)) return;
        if (activePointers.size === 0) controller?.endDrag();

        try {
            (e.target as Element).releasePointerCapture(e.pointerId);
        } catch (ex) {}
    }

    function onWheel(e: WheelEvent) {
        if (displayOnly || isBgMoveMode || !controller || !canvas) return;

        e.preventDefault();
        const zoom = controller.getCurrentZoom() + (e.deltaY < 0 ? 1 : -1);
        const rect = canvas.getBoundingClientRect();
        controller.zoomAtPoint(zoom, e.clientX - rect.left, e.clientY - rect.top);
    }
</script>

<canvas
    bind:this={canvas}
    class={[
        'absolute inset-0 block h-full w-full touch-none transition-opacity duration-300',
        hasModel ? 'opacity-100' : 'opacity-0',
    ]}
    onpointerdown={onPointerDown}
    onpointermove={onPointerMove}
    onpointerup={onPointerUp}
    onpointercancel={onPointerUp}
    onpointerleave={onPointerUp}
    onwheel={onWheel}
></canvas>

{#if !hasModel && isLoading}
    <CanvasOverlay
        bg={transparent ? 'bg-transparent' : 'bg-background/80'}
        leftInset={overlayInsets.left}
        rightInset={overlayInsets.right}
        bottomInset={overlayInsets.bottom}
    >
        <div class="text-center">
            <img src="/gfloading.gif" alt="" class="mx-auto mb-4 h-24 w-24" />
            <p class="text-foreground-secondary font-medium">{loadingLabel}</p>
            {#if controller?.state.loadingStep}
                <p class="text-foreground-tertiary mt-2 text-sm">{controller.state.loadingStep}</p>
            {/if}
        </div>
    </CanvasOverlay>
{:else if !hasModel && controller?.state.loading === ModelLoadingState.ERROR}
    <ErrorOverlay
        message={controller.state.error ?? 'This model could not be loaded.'}
        {onRetry}
        leftInset={overlayInsets.left}
        rightInset={overlayInsets.right}
        bottomInset={overlayInsets.bottom}
    />
{/if}
