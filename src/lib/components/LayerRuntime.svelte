<script lang="ts">
    import { untrack } from 'svelte';
    import { ModelLoadingState, type Live2DController, type Live2DLayer } from '#lib/live2d/Live2DController.svelte.ts';
    import type { Live2DFitDisplacement } from '#lib/live2d/types.ts';
    import { loadSharedModelData } from '#lib/model-data/gun.ts';
    import { decensor } from '#lib/stores/gun-page.ts';
    import { layers, type ViewerLayer } from '#lib/stores/layers.ts';
    import type { InitParams } from '#lib/urlSchema.ts';

    let {
        layer,
        controller,
        label,
        assetBaseUrl,
        initialPlacement = null,
        getDisplacement,
    }: {
        layer: ViewerLayer;
        controller: Live2DController;
        label: string;
        assetBaseUrl: string;
        initialPlacement?: InitParams | null;
        getDisplacement: () => Live2DFitDisplacement | undefined;
    } = $props();

    const id = untrack(() => layer.id);
    let loadedRevision = -1;
    let censorParts: string[] = [];

    let runtime = $state.raw<Live2DLayer>();
    let entryId = $derived(layer.entry?.id ?? '');
    let variant = $derived(layer.variant);
    let revision = $derived(layer.revision);
    let visible = $derived(layer.visible);

    $effect(() => {
        const owner = controller;
        untrack(() => {
            runtime = owner.getLayer(id) ?? owner.addLayer({ id });
        });
        return () => void owner.removeLayer(id);
    });

    $effect(() => {
        if (runtime) runtime.label = label;
    });

    $effect(() => {
        const target = runtime;
        const show = visible;
        untrack(() => target?.setVisible(show));
    });

    $effect(() => {
        const target = runtime;
        entryId;
        variant;
        revision;
        if (!target || !entryId) return;

        let isStale = false;
        untrack(() => load(target, () => isStale));
        return () => {
            isStale = true;
            target.cancelLoad();
        };
    });

    async function load(target: Live2DLayer, isStale: () => boolean) {
        const entry = layer.entry;
        if (!entry) return;

        const targetVariant = variant;
        const isReset = revision !== loadedRevision;
        const keepPlacement = !isReset && !!target.model && $layers.length > 1;
        loadedRevision = revision;

        target.state.error = null;
        target.state.loadingStep = 'Loading model data';
        target.state.loading = ModelLoadingState.LOADING;

        const fail = (message: string) => {
            target.state.error = message;
            target.state.loading = ModelLoadingState.ERROR;
        };

        try {
            const data = await loadSharedModelData(entry);
            if (isStale()) return;
            if (data.assetsMissing) {
                fail('No Live2D assets are configured for this deployment.');
                return;
            }

            const loaded = await target.load({
                entry: { ...entry, renderOverride: data.renderOverrides[targetVariant] },
                variant: targetVariant,
                motionData: data.motionData[targetVariant],
                voiceData: data.voiceData[targetVariant],
                normalVoiceData: data.voiceData['normal'],
                assetBaseUrl,
                keepPlacement,
                displacement: getDisplacement(),
            });
            if (!loaded || isStale()) return;
            censorParts = data.censorParts[targetVariant] ?? [];
        } catch (err) {
            if (!isStale()) fail(`Could not load data for "${entry.code}". ${(err as Error).message}`);
            return;
        }

        if (!keepPlacement && initialPlacement) target.applyPlacement(initialPlacement);
        if (!$decensor) setCensored(target, true);
        if (layer.snapshot) target.applySnapshot(layer.snapshot);
    }

    function setCensored(target: Live2DLayer, censored: boolean) {
        for (const partId of censorParts) target.setPartOpacity(partId, censored ? 0 : 1);
    }

    let appliedDecensor = untrack(() => $decensor);
    $effect(() => {
        const showAll = $decensor;
        if (showAll === appliedDecensor) return;
        appliedDecensor = showAll;
        untrack(() => {
            if (runtime?.state.loading === ModelLoadingState.READY) setCensored(runtime, !showAll);
        });
    });
</script>
