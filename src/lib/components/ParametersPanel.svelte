<script lang="ts">
    import { TriangleAlert, X } from '@lucide/svelte';
    import { Separator } from '#lib/components/ui/separator/index.ts';
    import LayerNameSuffix from '#lib/components/LayerNameSuffix.svelte';
    import PanelButton from '#lib/components/PanelButton.svelte';
    import PanelCheckbox from '#lib/components/PanelCheckbox.svelte';
    import RangeSlider from '#lib/components/RangeSlider.svelte';
    import { getControllerContext } from '#lib/live2d/controllerContext.ts';
    import { activeLayerId, reloadLayer } from '#lib/stores/layers.ts';

    const controller = getControllerContext();

    let isStopped = $derived(($controller?.state.motionsPaused ?? false) && !($controller?.state.isFrozen ?? false));

    $effect(() => {
        if (!$controller || !$controller.state.followParameterValues) return;
        if (!$controller.state.hasModel) return;

        const updateParams = () => {
            $controller?.refreshParametersState();
        };

        $controller.app.ticker.add(updateParams);
        return () => {
            $controller?.app?.ticker.remove(updateParams);
        };
    });
</script>

<div class="flex h-full flex-col overflow-hidden">
    <div class="border-border border-b p-4">
        <div class="flex items-center gap-2">
            <h3 class="subtitle text-foreground-secondary text-lg font-semibold tracking-wide">Parameters</h3>
            <LayerNameSuffix />
            <PanelButton
                onclick={() => (isStopped ? reloadLayer($activeLayerId) : $controller?.pauseMotions())}
                class="min-w-13 p-2"
                title={isStopped
                    ? 'Reset the model to start its motions again'
                    : 'Stop motions, resume by resetting or by playing a motion from button or hitbox'}
            >
                {isStopped ? 'Reset' : 'Stop'}
            </PanelButton>
            <PanelButton
                onclick={() => $controller?.setFrozen(!$controller.state.isFrozen)}
                isActive={$controller?.state.isFrozen ?? false}
                class="p-2"
                title="Suspend breath, physics, pose and gaze so manual values hold still"
                aria-pressed={$controller?.state.isFrozen ?? false}
            >
                Freeze
            </PanelButton>
        </div>
        <div class="mt-3 flex flex-col gap-3">
            <PanelCheckbox
                label="Follow animation"
                checked={$controller?.state.followParameterValues ?? false}
                onCheckedChange={(checked) => $controller?.setFollowParameters(checked)}
            />
            <PanelCheckbox
                label="Custom initial positioning"
                checked={$controller?.state.useCustomInitialPositioning ?? true}
                onCheckedChange={(checked) => {
                    if ($controller) $controller.state.useCustomInitialPositioning = checked;
                }}
            />
        </div>

        <div class="mt-4 flex flex-col gap-1">
            <div class="flex items-center justify-between">
                <label for="focus-slider" class="text-foreground-secondary text-xs">Look Focus Strength</label>
                <span class="text-foreground-tertiary font-mono text-xs">{$controller?.state.focusWeight ?? 3}</span>
            </div>
            <RangeSlider
                id="focus-slider"
                min="1"
                max="10"
                step="0.5"
                value={$controller?.state.focusWeight ?? 3}
                oninput={(e) => $controller?.setFocusWeight(parseFloat(e.currentTarget.value))}
                title="Adjust the sensitivity of the model's gaze tracking"
            />
        </div>
    </div>

    {#if $controller?.state.hasModel}
        <div class="relative flex min-h-0 flex-1 flex-col">
            {#if ($controller?.state.overriddenParams.length ?? 0) > 0}
                <div class="absolute top-4 right-4 left-4 z-10">
                    <PanelButton onclick={() => $controller?.releaseAllParameters()} class="h-9 w-full px-3 shadow-md">
                        Release all ({$controller?.state.overriddenParams.length})
                    </PanelButton>
                </div>
            {/if}
            <div class="custom-scrollbar flex flex-1 flex-col gap-3 overflow-y-auto p-4">
                <p class="text-foreground-tertiary shrink-0 text-xs">
                    Moving a slider pins that parameter, allowing adjustments without being changed by the model's
                    animation.
                </p>
                <Separator class="bg-border my-2" />
                {#each $controller?.state.parameters ?? [] as param (param.index)}
                    <div class="flex flex-col gap-1">
                        <div class="flex items-center justify-between gap-2">
                            <div class="flex min-w-0 flex-1 items-center gap-1">
                                <label
                                    for="param-slider-{param.index}"
                                    class="user-select-none text-foreground-secondary truncate text-xs {param.missing
                                        ? 'text-amber-500'
                                        : ''}"
                                    title={param.name}
                                >
                                    {param.name}
                                </label>
                                {#if param.missing}
                                    <TriangleAlert class="h-3 w-3 flex-shrink-0 text-amber-500" />
                                {/if}
                            </div>
                            {#if $controller?.state.overriddenParams.includes(param.index)}
                                <button
                                    onclick={() => $controller?.releaseParameter(param.index)}
                                    class="text-accent flex shrink-0 items-center gap-1 font-mono text-xs"
                                    title="Release to animation control"
                                    aria-label="Release {param.name} to animation control"
                                >
                                    <X class="h-3 w-3" />
                                    {param.value.toFixed(2)}
                                </button>
                            {:else}
                                <span class="user-select-none text-foreground-tertiary shrink-0 font-mono text-xs"
                                    >{param.value.toFixed(2)}</span
                                >
                            {/if}
                        </div>
                        <RangeSlider
                            id="param-slider-{param.index}"
                            min={param.min}
                            max={param.max}
                            step="0.01"
                            value={param.value}
                            oninput={(e) =>
                                $controller?.setParameterValue(param.name, parseFloat(e.currentTarget.value))}
                        />
                    </div>
                {/each}
            </div>
        </div>
    {/if}
</div>
