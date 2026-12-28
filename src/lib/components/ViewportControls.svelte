<script lang="ts">
    import { Move, Eye } from '@lucide/svelte';
    import MorphingChevron from '#lib/components/MorphingChevron.svelte';
    import SpeedDrawButton from '#lib/components/SpeedDrawButton.svelte';
    import ZoomBar from '#lib/components/ZoomBar.svelte';
    import { ZOOM_MIN, ZOOM_MAX } from '#lib/live2d/Live2DController.svelte.ts';
    import { uiState } from '#lib/stores/gun-page.ts';
    import { getControllerContext } from '#lib/live2d/controllerContext.ts';

    const controller = getControllerContext();

    let {
        hideChevronOnTablet = false,
        hideMobileChevron = false,
        isBgMoveMode = $bindable(false),
    }: {
        hideChevronOnTablet?: boolean;
        hideMobileChevron?: boolean;
        isBgMoveMode?: boolean;
    } = $props();

    const step = 2;

    function togglePanel() {
        uiState.update((s) => ({ ...s, isLeftPanelOpen: !s.isLeftPanelOpen }));
    }

    function toggleMoveMode() {
        $controller?.setMoveMode(!$controller.state.isMoveMode);
        if ($controller?.state.isMoveMode) {
            isBgMoveMode = false;
        }
    }

    function toggleAlwaysFocus() {
        const current = $controller?.state.isAlwaysFocus ?? false;
        $controller?.setAlwaysFocus(!current);
    }

    function adjustZoom(delta: number) {
        const current = $controller?.getCurrentZoom() ?? 0;
        const newZoom = current + delta;
        $controller?.setZoom(newZoom, { hard: true });
    }
</script>

<SpeedDrawButton
    onclick={togglePanel}
    class={hideMobileChevron ? 'hidden' : hideChevronOnTablet ? 'md:hidden 2xl:flex' : ''}
    title={$uiState.isLeftPanelOpen ? 'Collapse list' : 'Expand list'}
    ariaLabel={$uiState.isLeftPanelOpen ? 'Collapse model list panel' : 'Expand model list panel'}
    ariaPressed={$uiState.isLeftPanelOpen}
>
    <MorphingChevron class="h-5 w-5" pointsRight={!$uiState.isLeftPanelOpen} />
</SpeedDrawButton>

<SpeedDrawButton
    onclick={toggleMoveMode}
    title="Toggle Drag/Move Mode (Keyboard: M)"
    ariaLabel="Toggle canvas move mode"
    ariaPressed={$controller?.state.isMoveMode}
    isActive={$controller?.state.isMoveMode ?? false}
>
    <Move class="h-5 w-5" />
</SpeedDrawButton>

<SpeedDrawButton
    onclick={toggleAlwaysFocus}
    title="Toggle Always-On Focus Tracking (Keyboard: F)"
    ariaLabel="Toggle always-on focus tracking"
    ariaPressed={$controller?.state.isAlwaysFocus}
    isActive={$controller?.state.isAlwaysFocus ?? false}
    class="hidden md:flex"
>
    <Eye class="h-5 w-5" />
</SpeedDrawButton>

<ZoomBar
    target="model"
    min={ZOOM_MIN}
    max={ZOOM_MAX}
    {step}
    value={$controller?.state.scaleMultiplier ?? 0}
    hasShortcut
    onInput={(value) => $controller?.setZoom(value)}
    onStep={adjustZoom}
/>
