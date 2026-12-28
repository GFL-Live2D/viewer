<script lang="ts">
    import LayerNameSuffix from '#lib/components/LayerNameSuffix.svelte';
    import PanelButton from '#lib/components/PanelButton.svelte';
    import PanelCheckbox from '#lib/components/PanelCheckbox.svelte';
    import RangeSlider from '#lib/components/RangeSlider.svelte';
    import { getControllerContext } from '#lib/live2d/controllerContext.ts';

    const controller = getControllerContext();

    function hoverPart(id: string | null) {
        if (!$controller?.state.highlightHoveredPart) return;
        $controller?.highlightPart(id);
    }

    function setHighlightEnabled(enabled: boolean) {
        if (!$controller) return;
        $controller.state.highlightHoveredPart = enabled;
        if (!enabled) $controller.clearPartHighlight();
    }
</script>

<div class="flex h-full flex-col overflow-hidden">
    <div class="border-border border-b p-4">
        <div class="flex items-center justify-between gap-2">
            <h3 class="subtitle text-foreground-secondary text-lg font-semibold tracking-wide">Parts</h3>
            <LayerNameSuffix />
            <PanelButton
                onclick={() => $controller?.resetPartOpacities()}
                class="p-2"
                title="Reset all opacities to default"
            >
                Reset
            </PanelButton>
        </div>
        <div class="mt-3">
            <PanelCheckbox
                label="Highlight part on label hover"
                checked={$controller?.state.highlightHoveredPart ?? true}
                onCheckedChange={setHighlightEnabled}
            />
        </div>
    </div>

    {#if $controller?.state.hasModel}
        <div class="custom-scrollbar flex flex-1 flex-col gap-3 overflow-y-auto p-4">
            {#each $controller?.state.parts ?? [] as part (part.id)}
                <div class="flex flex-col gap-1">
                    <!-- svelte-ignore a11y_no_static_element_interactions -->
                    <div
                        class="flex items-center gap-2"
                        onmouseenter={() => hoverPart(part.id)}
                        onmouseleave={() => hoverPart(null)}
                        onfocusin={() => hoverPart(part.id)}
                        onfocusout={() => hoverPart(null)}
                    >
                        <label
                            for="part-opacity-{part.index}"
                            class="user-select-none text-foreground-secondary min-w-0 flex-1 truncate text-xs"
                            title={part.id}
                        >
                            {part.id}
                        </label>
                        <span class="user-select-none text-foreground-tertiary shrink-0 font-mono text-xs"
                            >{(part.opacity * 100).toFixed(0)}%</span
                        >
                    </div>
                    <RangeSlider
                        id="part-opacity-{part.index}"
                        min="0"
                        max="1"
                        step="0.01"
                        value={part.opacity}
                        oninput={(e) => $controller?.setPartOpacity(part.id, parseFloat(e.currentTarget.value))}
                    />
                </div>
            {/each}
        </div>
    {/if}
</div>
