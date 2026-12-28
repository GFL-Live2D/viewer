<script lang="ts">
    import { Layers, TriangleAlert } from '@lucide/svelte';
    import SpeedDrawButton from '#lib/components/SpeedDrawButton.svelte';
    import { ModelLoadingState } from '#lib/live2d/Live2DController.svelte.ts';
    import { getControllerContext } from '#lib/live2d/controllerContext.ts';
    import { layers } from '#lib/stores/layers.ts';
    import { uiState } from '#lib/stores/gun-page.ts';

    let { cardId }: { cardId: string } = $props();

    const controller = getControllerContext();

    let isOpen = $derived($uiState.isLayersOpen);
    let hasSeveral = $derived($layers.length > 1);
    let states = $derived($controller?.layers.map((layer) => layer.state.loading) ?? []);
    let status = $derived.by(() => {
        if (isOpen) return 'idle';
        if (states.includes(ModelLoadingState.ERROR)) return 'error';
        return states.includes(ModelLoadingState.LOADING) ? 'loading' : 'idle';
    });

    function toggle() {
        uiState.update((s) => ({ ...s, isLayersOpen: !s.isLayersOpen }));
    }
</script>

<div class="relative">
    <SpeedDrawButton
        onclick={toggle}
        title="Layers (Keyboard: L)"
        ariaLabel="Layers"
        isActive={isOpen}
        aria-expanded={isOpen}
        aria-controls={cardId}
    >
        {#if status === 'loading'}
            <span class="spinner" style="width: 1.25rem; height: 1.25rem;"></span>
        {:else if status === 'error'}
            <TriangleAlert class="h-5 w-5 text-amber-500" />
        {:else}
            <Layers class="h-5 w-5" />
        {/if}
    </SpeedDrawButton>
    {#if hasSeveral}
        <span
            class="bg-accent text-accent-foreground pointer-events-none absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full px-1 font-mono text-[10px] leading-none"
            aria-hidden="true">{$layers.length}</span
        >
    {/if}
</div>
