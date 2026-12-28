<script lang="ts">
    import { uiState } from '#lib/stores/gun-page.ts';
    import { getControllerContext } from '#lib/live2d/controllerContext.ts';
    import MorphingChevron from '#lib/components/MorphingChevron.svelte';
    import SpeedDrawButton from '#lib/components/SpeedDrawButton.svelte';
    import ZoomBar from '#lib/components/ZoomBar.svelte';
    import { Move, RotateCcw, Trash2 } from '@lucide/svelte';
    import type { Snippet } from 'svelte';
    import type BackgroundManager from '#lib/components/BackgroundManager.svelte';

    const controller = getControllerContext();

    let {
        bgHasImage = false,
        isBgMoveMode = $bindable(false),
        bgZoom = $bindable(0),
        bgManager,
        hideUI = false,
        children,
    }: {
        bgHasImage?: boolean;
        isBgMoveMode?: boolean;
        bgZoom?: number;
        bgManager?: BackgroundManager;
        hideUI?: boolean;
        children?: Snippet;
    } = $props();

    let isAllPanelsExpanded = $derived($uiState.isAllPanelsExpanded);

    function togglePanels() {
        uiState.update((s) => ({ ...s, isAllPanelsExpanded: !s.isAllPanelsExpanded }));
    }

    function toggleBgMoveMode() {
        isBgMoveMode = !isBgMoveMode;
        if (isBgMoveMode) {
            $controller?.setMoveMode(false);
        }
    }

    function setBackgroundZoom(value: number, smooth = false) {
        bgManager?.setZoom(value, { smooth });
    }

    function adjustBackgroundZoom(delta: number) {
        const current = bgManager?.getCurrentZoom() ?? bgZoom;
        setBackgroundZoom(Math.max(-10, Math.min(10, current + delta)));
    }
</script>

<div
    class={['hidden transition-opacity duration-300 2xl:block', hideUI && 'pointer-events-none opacity-0']}
    inert={hideUI}
>
    <SpeedDrawButton onclick={togglePanels} title={isAllPanelsExpanded ? 'Collapse panels' : 'Expand panels'}>
        <MorphingChevron class="h-5 w-5" pointsRight={isAllPanelsExpanded} />
    </SpeedDrawButton>
</div>

{@render children?.()}

{#if bgHasImage}
    <div
        class="flex min-h-0 shrink! [scrollbar-width:none]! flex-col gap-3 overflow-y-auto transition-opacity duration-300 *:shrink-0 {hideUI
            ? 'pointer-events-none opacity-0'
            : ''}"
    >
        <SpeedDrawButton
            onclick={toggleBgMoveMode}
            title={isBgMoveMode ? 'Disable background drag' : 'Enable background drag'}
            isActive={isBgMoveMode}
        >
            <Move class="h-5 w-5" />
        </SpeedDrawButton>
        <SpeedDrawButton onclick={() => bgManager?.reset()} title="Reset background">
            <RotateCcw class="h-5 w-5" />
        </SpeedDrawButton>
        <ZoomBar
            target="background"
            min={-10}
            max={10}
            step={1}
            value={bgZoom}
            onInput={(value) => setBackgroundZoom(value, true)}
            onStep={adjustBackgroundZoom}
        />
        <SpeedDrawButton onclick={() => bgManager?.clear()} title="Clear background">
            <Trash2 class="h-5 w-5" />
        </SpeedDrawButton>
    </div>
{/if}
