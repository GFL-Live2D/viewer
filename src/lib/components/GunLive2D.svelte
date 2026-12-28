<script lang="ts">
    import type { Live2DController } from '#lib/live2d/Live2DController.svelte.ts';
    import type { Live2DCharacterEntry, MotionDataMap, VoiceDataMap } from '#lib/live2d/types.ts';
    import Live2DCanvas from '#lib/components/Live2DCanvas.svelte';

    let {
        characterEntry,
        variant,
        motionData = undefined,
        voiceData = undefined,
        normalVoiceData = undefined,
        assetBaseUrl = '/assets',
        overlayInsets = { left: null, right: null, bottom: null },
        controller,
        canvas = $bindable<HTMLCanvasElement | undefined>(),
        displayOnly = false,
        transparent = false,
    }: {
        characterEntry: Live2DCharacterEntry;
        variant: string;
        motionData?: MotionDataMap;
        voiceData?: VoiceDataMap;
        normalVoiceData?: VoiceDataMap;
        assetBaseUrl?: string;
        overlayInsets?: { left: number | null; right: number | null; bottom: number | null };
        controller: Live2DController | undefined;
        canvas?: HTMLCanvasElement;
        displayOnly?: boolean;
        transparent?: boolean;
    } = $props();

    let lastLoadedSignature = '';

    $effect(() => {
        if (!controller || !motionData) return;
        const signature = `${characterEntry.id}-${variant}`;
        if (signature === lastLoadedSignature) return;
        lastLoadedSignature = signature;
        load();
    });

    function load() {
        controller?.loadCharacter(characterEntry, variant, motionData, voiceData, true, assetBaseUrl, normalVoiceData);
    }
</script>

<Live2DCanvas
    {controller}
    bind:canvas
    loadingLabel={characterEntry.code}
    isPending={!motionData}
    onRetry={load}
    {overlayInsets}
    {displayOnly}
    {transparent}
/>
