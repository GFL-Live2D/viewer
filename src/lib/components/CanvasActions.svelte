<script lang="ts">
    import { ArrowLeftRight } from '@lucide/svelte';
    import LayersButton from '#lib/components/LayersButton.svelte';
    import LayersCard from '#lib/components/LayersCard.svelte';
    import RevealButton from '#lib/components/RevealButton.svelte';
    import SpeedDrawButton from '#lib/components/SpeedDrawButton.svelte';
    import { uiState } from '#lib/stores/gun-page.ts';

    let {
        hideUI,
        enableFlash,
        revealVariant = 'responsive',
        otherVariantLabel,
        onSwapVariant,
        onToggleUI,
        onAddLayer,
    }: {
        hideUI: boolean;
        enableFlash: boolean;
        revealVariant?: 'responsive' | 'desktop';
        otherVariantLabel?: string;
        onSwapVariant: () => void;
        onToggleUI: () => void;
        onAddLayer: () => void;
    } = $props();

    const cardId = $props.id();
</script>

<div class="relative flex flex-row gap-3">
    <div class={['transition-opacity duration-300', hideUI && 'pointer-events-none opacity-0']} inert={hideUI}>
        <LayersButton {cardId} />
        <LayersCard id={cardId} isOpen={$uiState.isLayersOpen && !hideUI} onAdd={onAddLayer} />
    </div>
    {#if otherVariantLabel}
        <div class={['transition-opacity duration-300', hideUI && 'pointer-events-none opacity-0']} inert={hideUI}>
            <SpeedDrawButton onclick={onSwapVariant} title="Switch to {otherVariantLabel}" ariaLabel="Switch variant">
                <ArrowLeftRight class="h-5 w-5" />
            </SpeedDrawButton>
        </div>
    {/if}
    <RevealButton isVisible={!hideUI} {enableFlash} onToggle={onToggleUI} variant={revealVariant} />
</div>
