<script lang="ts">
    import { isCaptionDetached, modelNames, selectedCharacterEntry, uiState } from '#lib/stores/gun-page.ts';
    import { getControllerContext } from '#lib/live2d/controllerContext.ts';
    import { buildWikiLink } from '#lib/shareLinks.ts';
    import MotionGrid from '#lib/components/MotionGrid.svelte';
    import DetachableCaption from '#lib/components/DetachableCaption.svelte';
    import Separator from '#lib/components/ui/separator/separator.svelte';
    import { Checkbox } from '#lib/components/ui/checkbox/index.ts';
    import { Label } from '#lib/components/ui/label/index.ts';
    import { ExternalLink, SlidersHorizontal, Volume2, VolumeX } from '@lucide/svelte';
    import { DEFAULT_VOLUME, amplitudeToSlider, sliderToAmplitude } from '#lib/urlSchema.ts';

    const controller = getControllerContext();

    let {
        onPlayMotion,
        onReset,
    }: {
        onPlayMotion: (groupName: string, variantIndex: number) => void;
        onReset: () => void;
    } = $props();

    const THUMB_WIDTH = 8;

    let isAdjustingVolume = $state(false);
    let volumePercent = $derived(amplitudeToSlider($controller?.state.volume ?? DEFAULT_VOLUME));
    let isMuted = $derived($controller?.state.muted ?? false);
    let thumbCentreOffset = $derived(THUMB_WIDTH * (0.5 - volumePercent / 100));

    let quotesUrl = $derived.by(() => {
        const entry = $selectedCharacterEntry;
        if (!entry) return null;

        return buildWikiLink($modelNames[entry.id] || entry.gunName, 'Quotes');
    });

    function toggleParametersPanel() {
        uiState.update((s) => ({ ...s, isParametersPanelOpen: !s.isParametersPanelOpen }));
    }
</script>

{#if $controller?.state.motionGroups?.length}
    <div class="overflow-y-auto px-6 py-4">
        <div class="mb-3 flex items-center justify-between">
            <h3 class="subtitle text-foreground-secondary text-lg font-semibold tracking-wide">Motions</h3>
            <button
                onclick={toggleParametersPanel}
                class="group/btn border-border bg-background-tertiary hover:border-accent hover:bg-background-secondary hidden h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg border transition-all duration-300 active:scale-95 2xl:flex"
                title="Toggle parameters and parts panel"
            >
                <SlidersHorizontal
                    class="text-foreground-secondary group-hover/btn:text-foreground h-5 w-5 transition-all duration-300"
                />
            </button>
        </div>
        <p class="text-foreground-tertiary text-xs">
            Only one motion can play at a time. You must wait for it to finish or reset the model before playing
            another.
        </p>
        <Separator class="bg-border my-2" />
        <MotionGrid controller={$controller} {onPlayMotion} />

        <div class="mt-6">
            <div class="mb-3 flex items-center gap-2">
                <h3 class="subtitle text-foreground-secondary text-lg font-semibold tracking-wide">Voice</h3>
                {#if quotesUrl}
                    <a
                        href={quotesUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        class="text-foreground-tertiary hover:text-foreground transition-colors"
                        title="Open quotes in Wiki"
                        aria-label="Open quotes in Wiki"
                    >
                        <ExternalLink class="h-4 w-4 shrink-0" />
                    </a>
                {/if}
            </div>
            <div class="mb-3 flex items-center gap-3">
                <button
                    onclick={() => $controller?.setMuted(!isMuted)}
                    class="text-foreground-tertiary hover:text-foreground flex shrink-0 cursor-pointer transition-colors"
                    title={isMuted ? 'Unmute' : 'Mute'}
                    aria-label={isMuted ? 'Unmute' : 'Mute'}
                    aria-pressed={isMuted}
                >
                    {#if isMuted || volumePercent === 0}
                        <VolumeX class="h-4 w-4" />
                    {:else}
                        <Volume2 class="h-4 w-4" />
                    {/if}
                </button>
                <div class="relative flex-1">
                    {#if isAdjustingVolume}
                        <span
                            class="border-border bg-background-tertiary text-foreground pointer-events-none absolute bottom-full z-10 mb-1 -translate-x-1/2 rounded border px-1.5 py-0.5 font-mono text-xs shadow-lg"
                            style="left: calc({volumePercent}% + {thumbCentreOffset}px)"
                        >
                            {volumePercent}%
                        </span>
                    {/if}
                    <input
                        type="range"
                        min="0"
                        max="100"
                        step="1"
                        value={volumePercent}
                        oninput={(e) => $controller?.setVolume(sliderToAmplitude(parseInt(e.currentTarget.value, 10)))}
                        onpointerdown={(e) => {
                            e.currentTarget.setPointerCapture(e.pointerId);
                            isAdjustingVolume = true;
                        }}
                        onpointerup={() => (isAdjustingVolume = false)}
                        onpointercancel={() => (isAdjustingVolume = false)}
                        onfocus={() => (isAdjustingVolume = true)}
                        onblur={() => (isAdjustingVolume = false)}
                        class="range-slider block"
                        title="Voice line volume"
                        aria-label="Voice line volume"
                    />
                </div>
            </div>

            <div class="flex flex-col space-y-2">
                <div class="flex items-center space-x-2">
                    <Checkbox
                        id="force-lipsync"
                        checked={$controller.state.forceLipSync}
                        onCheckedChange={(checked: boolean) => $controller?.setForceLipSync(checked)}
                    />
                    <Label
                        for="force-lipsync"
                        class="text-foreground-secondary text-sm leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                        Force lip sync
                    </Label>
                </div>
                <div class="flex items-center space-x-2">
                    <Checkbox id="render-captions-canvas" bind:checked={$controller.state.renderCaptionsOnCanvas} />
                    <Label
                        for="render-captions-canvas"
                        class="text-foreground-secondary text-sm leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                        Render captions on canvas
                    </Label>
                </div>
            </div>

            {#if $controller}
                {const unmappedVoicelines = $derived($controller.getUnmappedVoicelines())}
                {#if unmappedVoicelines.length > 0}
                    <div class="mt-4">
                        <h4 class="text-foreground-tertiary mb-2 text-xs font-medium">Voicelines</h4>
                        <div class="grid grid-cols-2 gap-2">
                            {#each unmappedVoicelines as voiceline}
                                {const isPlaying = $derived(
                                    $controller.state.showProgressBar &&
                                        $controller.state.caption === voiceline.caption,
                                )}
                                <button
                                    onclick={() => $controller.playAudioOnly(voiceline.motionId)}
                                    class="border-border rounded border px-3 py-2 text-xs font-medium transition {isPlaying
                                        ? 'border-accent bg-accent text-white shadow-lg'
                                        : 'bg-background-secondary/30 text-foreground-secondary hover:border-accent hover:bg-background-tertiary hover:text-foreground'}"
                                    title={voiceline.caption}
                                >
                                    <span class="block truncate"
                                        >{voiceline.voice_key
                                            .split('_')
                                            .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
                                            .join(' ')}</span
                                    >
                                </button>
                            {/each}
                        </div>
                    </div>
                {/if}
            {/if}
        </div>
    </div>
{/if}

<div class="mt-auto p-6">
    <DetachableCaption
        showProgressBar={$controller?.state.showProgressBar ?? false}
        motionProgress={$controller?.state.motionProgress ?? 0}
        caption={$controller?.state.caption ?? null}
        onDetachedChange={(detached) => isCaptionDetached.set(detached)}
    />
</div>
