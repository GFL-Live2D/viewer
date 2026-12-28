<script lang="ts">
    import { onDestroy, tick, untrack } from 'svelte';
    import { slide } from 'svelte/transition';
    import { browser } from '$app/env';
    import { afterNavigate, goto } from '$app/navigation';
    import { ChevronDown, Info, ArrowLeftRight } from '@lucide/svelte';

    import MorphingChevron from '#lib/components/MorphingChevron.svelte';
    import Live2DCanvas from '#lib/components/Live2DCanvas.svelte';
    import LayerRuntime from '#lib/components/LayerRuntime.svelte';
    import CanvasActions from '#lib/components/CanvasActions.svelte';
    import CanvasOverlay from '#lib/components/CanvasOverlay.svelte';
    import BackgroundManager, { type BackgroundStatus } from '#lib/components/BackgroundManager.svelte';
    import BackgroundPicker from '#lib/components/BackgroundPicker.svelte';
    import ViewportControls from '#lib/components/ViewportControls.svelte';
    import PanelControls from '#lib/components/PanelControls.svelte';
    import GunPageHeader from '#lib/components/GunPageHeader.svelte';
    import ModelFilters from '#lib/components/ModelFilters.svelte';
    import ModelList from '#lib/components/ModelList.svelte';
    import ModelInfoPanel from '#lib/components/ModelInfoPanel.svelte';
    import GunNameDisplay from '#lib/components/GunNameDisplay.svelte';
    import MotionControlsPanel from '#lib/components/MotionControlsPanel.svelte';
    import ParametersPanel from '#lib/components/ParametersPanel.svelte';
    import PartsPanel from '#lib/components/PartsPanel.svelte';
    import ThemeToggle from '#lib/components/ThemeToggle.svelte';
    import CopyLinkButton from '#lib/components/CopyLinkButton.svelte';
    import FullscreenToggle from '#lib/components/FullscreenToggle.svelte';
    import PanelButton from '#lib/components/PanelButton.svelte';
    import SpeedDrawButton from '#lib/components/SpeedDrawButton.svelte';
    import TabbedPanel from '#lib/components/TabbedPanel.svelte';
    import ResizeHandle from '#lib/components/ResizeHandle.svelte';
    import { Live2DController, ModelLoadingState } from '#lib/live2d/Live2DController.svelte.ts';
    import { provideControllerContext } from '#lib/live2d/controllerContext.ts';
    import { resolveModel } from '#lib/modelResolve.ts';
    import { filterModels, buildModelNames } from '#lib/modelFilter.ts';
    import { buildQuery } from '#lib/shareLinks.ts';
    import { sidePanelMinWidth, desktopMinWidth } from '#lib/breakpoints.ts';
    import * as Resizable from '#lib/components/ui/resizable/index.ts';
    import * as Popover from '#lib/components/ui/popover/index.ts';

    import {
        selectedModel,
        selectedVariant,
        selectedCharacterEntry,
        searchQuery,
        sortBy,
        filterDuplicates,
        filteredModels as storeFilteredModels,
        modelNames,
        variantsByModel,
        uiState,
        viewerPreferences,
        isCaptionDetached,
        preferredVariantKind,
        subdomainMode as storeSubdomainMode,
        subdomain as storeSubdomain,
    } from '#lib/stores/gun-page.ts';
    import type { Live2DModelIndex } from '#lib/model-data/live2d.ts';
    import {
        activeLayer,
        activeLayerId,
        addLayer,
        layers,
        reloadLayer,
        setActiveLayer,
        setActiveModel,
    } from '#lib/stores/layers.ts';
    import { displayVariant, otherVariantOf } from '#lib/modelSelection.ts';
    import { applyInitState } from '#lib/initParams.ts';
    import type { Live2DBackgroundFrame } from '#lib/live2d/types.ts';
    import { readInitParams, requestedVariant, URL_PARAM } from '#lib/urlSchema.ts';

    let {
        models,
        aliases = {},
        modelSearchTerms,
        variantsByModel: variantsByModelProp,
        assetBaseUrl,
        hideUIOnLoad = false,
        transparent = false,
        subdomainMode = false,
        subdomain = '',
        subdomainModel = null,
    }: {
        models: Live2DModelIndex[];
        aliases: Record<string, string>;
        modelSearchTerms: Record<string, string>;
        variantsByModel: Record<string, string[]>;
        assetBaseUrl: string;
        hideUIOnLoad?: boolean;
        transparent?: boolean;
        subdomainMode?: boolean;
        subdomain?: string;
        subdomainModel?: Live2DModelIndex | null;
    } = $props();

    let isLeftPanelOpen = $derived($uiState.isLeftPanelOpen);
    let isAllPanelsExpanded = $derived($uiState.isAllPanelsExpanded);
    let isParametersPanelOpen = $derived($uiState.isParametersPanelOpen);

    let hideUI = $state(untrack(() => hideUIOnLoad));
    let shouldApplyInitialCaptionMode = true;

    const initParams = browser ? readInitParams(new URLSearchParams(window.location.search)) : {};

    let buttonFadeTimer: NodeJS.Timeout | undefined = undefined;

    let bgZoom = $state(0);
    let bgHasImage = $state(false);
    let bgManager = $state<BackgroundManager | undefined>();

    let backgroundImage = $state('');
    let backgroundIsVideo = $state(false);
    let backgroundFrame = $state.raw<Live2DBackgroundFrame>();
    let backgroundPresetId = $state('');
    let backgroundStatus = $state<BackgroundStatus>('idle');

    let bgSeeded = false;
    $effect(() => {
        if (bgManager && initParams.background && !bgSeeded) {
            bgSeeded = true;
            bgManager.setBackgroundUrl(initParams.background, {
                x: initParams.bgX,
                y: initParams.bgY,
                scale: initParams.bgScale,
                auto: initParams.bgAuto,
            });
        }
    });

    let bgX = $state(0);
    let bgY = $state(0);
    let bgScale = $state(1);

    $effect(() => {
        if (!controller) return;
        if (!backgroundImage) {
            void controller.setBackground(null);
            return;
        }

        let stale = false;
        backgroundStatus = 'loading';
        controller
            .setBackground(backgroundImage, { frame: backgroundFrame, video: backgroundIsVideo })
            .catch(() => false)
            .then((shown) => {
                if (stale) return;
                if (shown) backgroundStatus = 'idle';
                else bgManager?.fail();
            });

        return () => {
            stale = true;
        };
    });

    $effect(() => {
        if (controller && backgroundImage) {
            controller.updateBackground(bgX, bgY, bgScale);
        }
    });

    let baseHost = $derived.by(() => {
        if (typeof window === 'undefined') return '';
        return window.location.host;
    });

    $effect(() => {
        storeSubdomainMode.set(subdomainMode);
        storeSubdomain.set(subdomain);
    });

    modelNames.set(buildModelNames(untrack(() => models)));
    variantsByModel.set(untrack(() => variantsByModelProp));

    $effect(() => {
        modelNames.set(buildModelNames(models));
        variantsByModel.set(variantsByModelProp);
    });

    let isBgMoveMode = $state(false);

    let controller = $state<Live2DController>();
    const controllerContext = provideControllerContext();
    let canvas = $state<HTMLCanvasElement>();
    const baseLayerId = untrack(() => $layers[0].id);

    let activeTab = $state<'info' | 'motions' | 'params' | 'parts'>('info');
    let isTabPanelOpen = $state(true);
    let drawerHeight = $state(45);
    let isModelDetailsExpanded = $state(
        browser && window.innerWidth >= sidePanelMinWidth() && window.innerHeight >= 600,
    );
    let dragStartY = $state(0);
    let dragStartHeight = $state(0);

    let viewport = $state<{ width: number; height: number } | null>(
        browser ? { width: window.innerWidth, height: window.innerHeight } : null,
    );

    let isDesktopWidth = $derived((viewport?.width ?? 0) >= desktopMinWidth());
    let hasSidePanelLayout = $derived((viewport?.width ?? 0) >= sidePanelMinWidth());
    let viewportHeight = $derived(viewport?.height ?? 0);

    $effect(() => {
        const updateViewport = () => {
            viewport = { width: window.innerWidth, height: window.innerHeight };
        };
        updateViewport();
        window.addEventListener('resize', updateViewport);
        return () => window.removeEventListener('resize', updateViewport);
    });

    let canvasInsets = $derived.by(() => {
        if (hideUI) return { left: 0, right: 0, bottom: 0 };
        if (!viewport) return { left: null, right: null, bottom: null };

        return {
            left: hasSidePanelLayout && isLeftPanelOpen ? (isDesktopWidth ? 600 : 400) : 0,
            right: isDesktopWidth && isAllPanelsExpanded ? (isParametersPanelOpen ? 600 : 300) : 0,
            bottom: !hasSidePanelLayout ? viewportHeight * (drawerHeight / 100) : 0,
        };
    });

    let filteredModels = $derived(
        filterModels({
            models,
            modelNames: $modelNames,
            modelSearchTerms,
            filterDuplicates: $filterDuplicates,
            searchQuery: $searchQuery,
            sortBy: $sortBy,
        }),
    );

    let selectedModelName = $derived($modelNames[$selectedModel] ?? $selectedModel?.replace(/_/g, ' ') ?? '');

    $effect(() => {
        if (canvas && !controller) {
            controller = new Live2DController(canvas, { initialLayerId: untrack(() => $layers[0].id) });
            controller.onLayerSelected = setActiveLayer;

            const prefs = untrack(() => $viewerPreferences);
            controller.state.renderCaptionsOnCanvas = shouldApplyInitialCaptionMode
                ? untrack(() => hideUI)
                : prefs.renderCaptionsOnCanvas;
            shouldApplyInitialCaptionMode = false;
            controller.state.followParameterValues = prefs.followParameterValues;
            controller.state.focusWeight = prefs.focusWeight;
            controller.state.isAlwaysFocus = prefs.isAlwaysFocus;
            controller.state.showHitboxDebug = prefs.showHitboxDebug;
            controller.state.useCustomInitialPositioning = prefs.useCustomInitialPositioning;

            applyInitState(controller, initParams, { background: false });
        }
    });

    $effect(() => {
        const ids = $layers.map((layer) => layer.id);
        const activeId = $activeLayerId;
        if (!controller?.layers.length) return;
        untrack(() => {
            controller?.setLayerOrder(ids);
            controller?.setActiveLayer(activeId);
        });
    });

    $effect(() => {
        if (!controller) return;

        controller.setCaptionInsets(canvasInsets.left ?? 0, canvasInsets.right ?? 0, canvasInsets.bottom ?? 0);
    });

    $effect(() => {
        controller?.setCanvasCaptionSuppressed($isCaptionDetached);
    });

    $effect(() => {
        if (!controller) return;
        const {
            renderCaptionsOnCanvas,
            followParameterValues,
            focusWeight,
            isAlwaysFocus,
            showHitboxDebug,
            useCustomInitialPositioning,
        } = controller.state;
        viewerPreferences.set({
            renderCaptionsOnCanvas,
            followParameterValues,
            focusWeight,
            isAlwaysFocus,
            showHitboxDebug,
            useCustomInitialPositioning,
        });
    });

    $effect(() => {
        controllerContext.set(controller);
    });

    storeFilteredModels.set(untrack(() => filteredModels));
    $effect(() => {
        storeFilteredModels.set(filteredModels);
    });

    onDestroy(() => {
        if (controller) controller.cleanup();
        clearTimeout(buttonFadeTimer);
    });

    function getDisplayVariant(variant: string) {
        return variant ? displayVariant(variant) : '';
    }

    function findModelByQuery(query: string): Live2DModelIndex | undefined {
        return resolveModel(models, query, aliases) ?? undefined;
    }

    let currentDisplayVariant = $derived(getDisplayVariant($selectedVariant));

    const SITE_TITLE = 'GFL Live2D Viewer';
    const SITE_DESCRIPTION =
        "View all Girls' Frontline (GFL) Live2D models in your browser. Play synced T-Doll motions and voice lines, layer several models, browse backgrounds and art, or get an embed onto your own page.";
    let siteOrigin = $state('');
    $effect(() => {
        siteOrigin = location.origin;
    });
    let siteJsonLd = $derived(
        JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            name: SITE_TITLE,
            url: `${siteOrigin}/`,
        }),
    );

    let randomPickId = $state('');
    let visitorPresent = $state(false);

    $effect(() => {
        if (!randomPickId || visitorPresent) return;
        const reveal = () => (visitorPresent = true);
        const events = ['pointerdown', 'keydown', 'wheel', 'touchstart', 'blur'] as const;
        const onVisibility = () => document.hidden && reveal();
        for (const e of events) window.addEventListener(e, reveal, { once: true, passive: true });
        document.addEventListener('visibilitychange', onVisibility);
        return () => {
            for (const e of events) window.removeEventListener(e, reveal);
            document.removeEventListener('visibilitychange', onVisibility);
        };
    });

    let pageTitle = $derived.by(() => {
        const entry = $selectedCharacterEntry;
        if (!entry) return SITE_TITLE;
        if (randomPickId && !visitorPresent && $selectedModel === randomPickId) return SITE_TITLE;

        let n = selectedModelName;
        if ((!n || n === '') && entry) {
            n = entry.gunName || entry.code;
            n = String(n).replace(/_/g, ' ');
        }

        const c = entry.costumeName;

        const v = currentDisplayVariant === 'normal' ? '' : currentDisplayVariant;

        let t = n;
        if (c) t += `: ${c}`;
        if (v) {
            const vCap = v.charAt(0).toUpperCase() + v.slice(1);
            t += ` (${vCap})`;
        }

        return t;
    });

    function getFitDisplacement() {
        if (hideUI) return undefined;
        if (hasSidePanelLayout) return !isDesktopWidth && isLeftPanelOpen ? { x: 200 } : undefined;
        return canvasInsets.bottom ? { y: -canvasInsets.bottom / 2 } : undefined;
    }

    function selectModelVariant(modelId: string, variant: string = 'normal') {
        const entry = models.find((m: Live2DModelIndex) => m.id === modelId);
        if (!entry) return;
        setActiveModel(entry, variant);
        preferredVariantKind.set(getDisplayVariant(variant) === 'damaged' ? 'damaged' : 'normal');
    }

    function openLayersCard() {
        uiState.update((s) => ({ ...s, isLayersOpen: true }));
    }

    function handleAddModel(modelId: string, variant: string) {
        const entry = models.find((m: Live2DModelIndex) => m.id === modelId);
        if (!entry) return;
        addLayer(entry, variant);
        openLayersCard();
    }

    function handleAddLayer() {
        addLayer();
        openLayersCard();
        if (isDesktopWidth) return;

        activeTab = 'info';
        if (hasSidePanelLayout) uiState.update((s) => ({ ...s, isLeftPanelOpen: true }));
        else drawerHeight = Math.max(45, drawerHeight);
    }

    let otherVariant = $derived(otherVariantOf($selectedCharacterEntry, $selectedVariant, $variantsByModel));

    function handleSwapVariant() {
        const entry = $selectedCharacterEntry;
        if (!entry || !otherVariant) return;
        selectModelVariant(entry.id, otherVariant);
    }

    function playMotion(groupName: string, variantIndex: number) {
        if (controller) {
            controller.playMotionGroup(groupName, variantIndex);
        }
    }

    let hasPickedInitialModel = false;

    $effect(() => {
        if (models.length > 0 && !hasPickedInitialModel) {
            if ($selectedModel) {
                hasPickedInitialModel = true;
                return;
            }

            let initialModel: Live2DModelIndex | undefined;
            let queryVariant = '';

            if (typeof window !== 'undefined') {
                const params = new URLSearchParams(window.location.search);
                const modelQuery = params.get(URL_PARAM.model)?.toLowerCase();
                if (modelQuery) {
                    initialModel = findModelByQuery(modelQuery);
                }
                queryVariant = requestedVariant(params);
            }

            if (!initialModel && subdomainModel) {
                initialModel = models.find((m: Live2DModelIndex) => m.id === subdomainModel.id);
            }

            if (!initialModel) {
                initialModel = filteredModels[Math.floor(Math.random() * filteredModels.length)];
                randomPickId = initialModel?.id ?? '';
            }

            if (initialModel) {
                const variants = $variantsByModel[initialModel.directory] ?? [];
                let targetVariant = '';

                if (queryVariant) {
                    targetVariant = variants.find((v) => v.toLowerCase() === queryVariant.toLowerCase()) || '';
                }

                if (!targetVariant) {
                    targetVariant =
                        variants.length > 1
                            ? variants.find((v: string) => v.toLowerCase() === 'normal') || variants[0]
                            : variants[0] || 'normal';
                }

                hasPickedInitialModel = true;
                selectModelVariant(initialModel.id, targetVariant);
            }
        }
    });

    let routerReady = $state(false);

    afterNavigate(({ shallow, type }) => {
        if (shallow && type === 'goto') return;

        return (routerReady = true);
    });

    $effect(() => {
        if (!routerReady || subdomainMode || !$selectedModel) return;

        if (!$selectedCharacterEntry) return;

        const query = buildQuery({
            model: $selectedCharacterEntry,
            variant: currentDisplayVariant,
            hideUI,
            transparent,
            readable: true,
        });

        const next = `${window.location.pathname}?${query}`;
        const settled = new URLSearchParams(query).toString();
        if (settled !== new URLSearchParams(window.location.search).toString()) {
            goto(next, { shallow: true, replace: true });
        }
    });

    function handleReset() {
        reloadLayer($activeLayerId);
    }

    function handleRevealToggle() {
        hideUI = !hideUI;
    }

    function adjustZoom(delta: number) {
        const current = controller?.getCurrentZoom() ?? 0;
        controller?.setZoom(current + delta, { hard: true });
    }

    function handleKeyboardShortcuts(e: KeyboardEvent) {
        if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

        switch (e.key.toLowerCase()) {
            case 'm':
                e.preventDefault();
                controller?.setMoveMode(!controller.state.isMoveMode);
                if (controller?.state.isMoveMode) isBgMoveMode = false;
                break;
            case 'f':
                e.preventDefault();
                const currentFocus = controller?.state.isAlwaysFocus ?? false;
                controller?.setAlwaysFocus(!currentFocus);
                break;
            case 'l':
                if (e.ctrlKey || e.metaKey || e.altKey) return;
                e.preventDefault();
                uiState.update((s) => ({ ...s, isLayersOpen: !s.isLayersOpen }));
                break;
            case '+':
            case '=':
                e.preventDefault();
                adjustZoom(1);
                break;
            case '-':
                e.preventDefault();
                adjustZoom(-1);
                break;
        }
    }

    function togglePanel() {
        uiState.update((s) => ({ ...s, isLeftPanelOpen: !s.isLeftPanelOpen }));
    }

    function handleDragStart(e: PointerEvent) {
        dragStartY = e.clientY;
        dragStartHeight = drawerHeight;
    }

    function handleDrag(e: PointerEvent) {
        const deltaY = dragStartY - e.clientY;
        const viewportHeight = window.innerHeight;
        const deltaPercent = (deltaY / viewportHeight) * 100;
        const newHeight = dragStartHeight + deltaPercent;

        drawerHeight = Math.max(5, Math.min(100, newHeight));
    }

    function handleDragEnd() {}

    function handleDoubleClick() {
        drawerHeight = drawerHeight > 60 ? 45 : 75;
    }

    function toggleTabPanel() {
        isTabPanelOpen = !isTabPanelOpen;
    }
</script>

<svelte:window onkeydown={handleKeyboardShortcuts} />

<svelte:head>
    <title>{pageTitle}</title>
    <meta name="description" content={SITE_DESCRIPTION} />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content={SITE_TITLE} />
    <meta property="og:title" content={SITE_TITLE} />
    <meta property="og:description" content={SITE_DESCRIPTION} />
    <meta name="twitter:card" content="summary" />
    <meta name="twitter:title" content={SITE_TITLE} />
    <meta name="twitter:description" content={SITE_DESCRIPTION} />
    {#if siteOrigin}
        {@html `<script type="application/ld+json">${siteJsonLd}</script>`}
    {/if}
    <link rel="preload" as="image" href="/gfloading.gif" />
    {#if transparent}
        <style>
            :global(body) {
                margin: 0;
                padding: 0;
                overflow: hidden;
                background-color: transparent;
            }
        </style>
    {:else}
        <style>
            :global(body) {
                margin: 0;
                padding: 0;
                overflow: hidden;
                background-color: var(--color-background);
            }
        </style>
    {/if}
</svelte:head>

{#snippet modelButtons()}
    <PanelButton onclick={handleReset} class="h-10 px-3 py-2">Reset Model</PanelButton>
    <PanelButton
        onclick={() => {
            if (controller) {
                controller.state.showHitboxDebug = !controller.state.showHitboxDebug;
            }
        }}
        isActive={controller?.state.showHitboxDebug ?? false}
        class="h-10 px-3 py-2"
    >
        {controller?.state.showHitboxDebug ? 'Hide Hitboxes' : 'Show Hitboxes'}
    </PanelButton>
{/snippet}

{#snippet compactMotionsTab()}
    <div class="custom-scrollbar flex h-full flex-col overflow-y-auto">
        <div class="grid grid-cols-2 gap-2 px-4 pt-4">
            {@render modelButtons()}
        </div>

        <div class="px-4 pt-4">
            <div class="flex items-center">
                <h2
                    class="text-foreground flex min-w-0 flex-1 items-center gap-3 text-2xl font-semibold tracking-tight"
                >
                    <GunNameDisplay
                        name={selectedModelName || $selectedCharacterEntry?.code || $selectedModel || 'Select Model'}
                        iconSize="h-6 w-6 ml-1"
                        iconColor="#F05A1C"
                    />
                    <CopyLinkButton />
                </h2>
                <button
                    onclick={() => (isModelDetailsExpanded = !isModelDetailsExpanded)}
                    class="text-foreground-tertiary hover:bg-background-tertiary hover:text-foreground flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors"
                    title={isModelDetailsExpanded ? 'Hide model details' : 'Show model details'}
                    aria-label={isModelDetailsExpanded ? 'Hide model details' : 'Show model details'}
                    aria-expanded={isModelDetailsExpanded}
                >
                    <ChevronDown
                        class="h-5 w-5 transition-transform duration-200 {isModelDetailsExpanded ? 'rotate-180' : ''}"
                    />
                </button>
            </div>

            {#if isModelDetailsExpanded}
                <div class="overflow-hidden" transition:slide={{ duration: 200 }}>
                    <div class="text-md space-y-2.5 pt-4">
                        {#if $selectedCharacterEntry?.costumeName}
                            <div class="text-accent flex gap-3">
                                <div
                                    class="my-0.5 w-0.5 shrink-0 self-stretch"
                                    style="background: linear-gradient(to bottom, var(--color-accent-secondary), var(--color-accent));"
                                ></div>
                                <span class="py-0.5 leading-tight font-bold">{$selectedCharacterEntry.costumeName}</span
                                >
                            </div>
                        {/if}
                        <div class="flex items-center gap-3">
                            {#if $selectedCharacterEntry?.code}
                                <div class="text-foreground-tertiary flex min-w-0 flex-1 gap-3">
                                    <div
                                        class="my-0.5 w-0.5 shrink-0 self-stretch"
                                        style="background: var(--text-tertiary);"
                                    ></div>
                                    <span
                                        class="truncate py-0.5 font-mono text-sm leading-tight font-medium tracking-widest uppercase"
                                        >{$selectedCharacterEntry.code}</span
                                    >
                                </div>
                            {/if}
                            {#if otherVariant}
                                <button
                                    onclick={handleSwapVariant}
                                    class="text-foreground-secondary hover:text-foreground hover:bg-background-tertiary flex shrink-0 items-center gap-1.5 rounded px-2 py-1 transition-colors"
                                    title="Switch to {getDisplayVariant(otherVariant)}"
                                    aria-label="Switch variant"
                                >
                                    <ArrowLeftRight class="h-3.5 w-3.5 shrink-0" />
                                    <span class="font-mono text-sm leading-tight font-medium tracking-widest uppercase"
                                        >{currentDisplayVariant || 'Normal'}</span
                                    >
                                </button>
                            {:else}
                                <span
                                    class="text-foreground-secondary shrink-0 px-2 font-mono text-sm leading-tight font-medium tracking-widest uppercase"
                                    >{currentDisplayVariant || 'Normal'}</span
                                >
                            {/if}
                        </div>
                    </div>
                </div>
            {/if}
        </div>

        <hr class="border-border mt-4" />
        <MotionControlsPanel onPlayMotion={playMotion} onReset={handleReset} />
    </div>
{/snippet}

<div class="fixed inset-0 h-full w-full overflow-hidden {transparent ? '' : 'bg-background'}" role="application">
    <BackgroundManager
        bind:this={bgManager}
        bind:isBgMoveMode
        bind:zoom={bgZoom}
        bind:hasImage={bgHasImage}
        bind:backgroundImage
        bind:frame={backgroundFrame}
        bind:isVideo={backgroundIsVideo}
        bind:presetId={backgroundPresetId}
        bind:status={backgroundStatus}
        {hideUI}
        bind:bgX
        bind:bgY
        bind:bgScale
        onReset={() => void tick().then(() => controller?.updateBackground(bgX, bgY, bgScale))}
    />
    <div class="absolute inset-0 isolate z-0">
        <Live2DCanvas
            {controller}
            bind:canvas
            loadingLabel={$selectedCharacterEntry?.code}
            isPending={!!$selectedCharacterEntry && controller?.state.loading === ModelLoadingState.IDLE}
            onRetry={handleReset}
            overlayInsets={canvasInsets}
            {isBgMoveMode}
            {transparent}
        />

        {#if controller}
            {#each $layers as layer (layer.id)}
                <LayerRuntime
                    {layer}
                    {controller}
                    label={layer.entry ? $modelNames[layer.entry.id] || layer.entry.code : ''}
                    {assetBaseUrl}
                    initialPlacement={layer.id === baseLayerId ? initParams : null}
                    getDisplacement={getFitDisplacement}
                />
            {/each}
        {/if}

        {#if $layers.length === 1 && !$activeLayer.entry}
            <CanvasOverlay
                bg={transparent ? 'bg-transparent' : 'bg-background/80'}
                leftInset={canvasInsets.left}
                rightInset={canvasInsets.right}
                bottomInset={canvasInsets.bottom}
            >
                <div class="text-center">
                    <img src="/gfloading.gif" alt="Loading..." class="mx-auto mb-4 h-24 w-24" />
                    <p class="text-foreground-secondary font-medium">Select a model to begin</p>
                </div>
            </CanvasOverlay>
        {/if}
    </div>

    <div class="pointer-events-none absolute inset-0 z-10 flex justify-between">
        <div class="hidden w-full justify-between md:flex">
            <div
                class={[
                    'absolute top-0 bottom-0 left-0 z-20 flex w-[400px] flex-col transition-transform duration-600 ease-in-out 2xl:w-[600px]',
                    !isLeftPanelOpen && '-translate-x-full',
                ]}
            >
                <div
                    class="border-border bg-background-secondary/95 flex h-full w-full flex-col overflow-hidden border-r transition-opacity duration-600 ease-in-out"
                    style="opacity: {hideUI ? 0 : 1}; pointer-events: {hideUI ? 'none' : 'auto'};"
                    inert={!isLeftPanelOpen}
                >
                    <div class="hidden 2xl:contents">
                        <GunPageHeader {baseHost} />
                        <ModelFilters onSelectModel={selectModelVariant} />

                        <ModelList
                            {models}
                            onSelectModel={selectModelVariant}
                            onAddModel={handleAddModel}
                            formatVariant={getDisplayVariant}
                        />
                    </div>
                    <div class="contents 2xl:hidden">
                        <TabbedPanel bind:activeTab>
                            {#if activeTab === 'info'}
                                <div class="custom-scrollbar flex h-full flex-col overflow-hidden">
                                    <GunPageHeader {baseHost} />
                                    <ModelFilters onSelectModel={selectModelVariant} />
                                    <ModelList
                                        {models}
                                        onSelectModel={selectModelVariant}
                                        onAddModel={handleAddModel}
                                        formatVariant={getDisplayVariant}
                                        isMobileTablet={true}
                                    />
                                </div>
                            {:else if activeTab === 'motions'}
                                {@render compactMotionsTab()}
                            {:else if activeTab === 'params'}
                                <div class="h-full overflow-hidden">
                                    <ParametersPanel />
                                </div>
                            {:else if activeTab === 'parts'}
                                <div class="h-full overflow-hidden">
                                    <PartsPanel />
                                </div>
                            {/if}
                        </TabbedPanel>
                    </div>
                </div>

                <div
                    class="absolute top-4 left-full z-50 ml-4 flex flex-row items-start gap-3 transition-opacity duration-600 ease-in-out"
                    style="opacity: {hideUI ? 0 : 1}; pointer-events: {hideUI ? 'none' : 'auto'};"
                >
                    <div
                        class="flex max-h-[calc(100dvh-2rem)] [scrollbar-width:none]! flex-col gap-3 overflow-y-auto *:shrink-0"
                    >
                        <div class="hidden md:block">
                            <ThemeToggle />
                        </div>

                        <SpeedDrawButton
                            onclick={togglePanel}
                            class="hidden md:flex 2xl:hidden"
                            title={isLeftPanelOpen ? 'Collapse list' : 'Expand list'}
                            ariaLabel={isLeftPanelOpen ? 'Collapse model list panel' : 'Expand model list panel'}
                            ariaPressed={isLeftPanelOpen}
                        >
                            <MorphingChevron class="h-5 w-5" pointsRight={!isLeftPanelOpen} />
                        </SpeedDrawButton>

                        <ViewportControls hideChevronOnTablet={true} bind:isBgMoveMode />
                    </div>

                    <div class="hidden md:block">
                        <FullscreenToggle />
                    </div>
                </div>
            </div>

            <div
                class="absolute top-0 right-0 bottom-0 z-20 hidden transition-transform ease-in-out select-none 2xl:flex {hideUI
                    ? 'translate-x-full'
                    : isAllPanelsExpanded
                      ? 'translate-x-0'
                      : isParametersPanelOpen
                        ? 'translate-x-[600px]'
                        : 'translate-x-[300px]'}"
                style="transition-duration: {isParametersPanelOpen ? 600 : 300}ms;"
            >
                <div
                    class="absolute top-4 right-full z-50 mr-4 flex max-h-[calc(100dvh-2rem)] flex-col items-end gap-3 *:shrink-0"
                    style="pointer-events: auto;"
                >
                    <CanvasActions
                        {hideUI}
                        enableFlash={hideUIOnLoad}
                        revealVariant="desktop"
                        otherVariantLabel={otherVariant && getDisplayVariant(otherVariant)}
                        onSwapVariant={handleSwapVariant}
                        onToggleUI={handleRevealToggle}
                        onAddLayer={handleAddLayer}
                    />

                    <PanelControls {bgHasImage} bind:isBgMoveMode bind:bgZoom {bgManager} {hideUI}>
                        <BackgroundPicker
                            selectedId={backgroundPresetId}
                            status={backgroundStatus}
                            {hideUI}
                            onSelect={(preset) => bgManager?.setPreset(preset)}
                            onUpload={(file) => bgManager?.loadAndSetBackgroundFile(file)}
                        />
                    </PanelControls>
                </div>

                <div
                    class="flex h-full w-full transition-opacity duration-600 ease-in-out"
                    style="opacity: {hideUI ? 0 : 1}; pointer-events: {hideUI ? 'none' : 'auto'};"
                    inert={hideUI || !isAllPanelsExpanded}
                >
                    <div
                        class="transition-width overflow-hidden duration-300 ease-in-out {isParametersPanelOpen
                            ? 'w-[300px]'
                            : 'w-0'}"
                        inert={hideUI || !isParametersPanelOpen}
                    >
                        <div
                            id="panel-a"
                            class="border-border bg-background-secondary/95 flex h-full w-[300px] flex-col border-l"
                        >
                            <Resizable.PaneGroup direction="vertical" class="h-full w-full">
                                <Resizable.Pane defaultSize={65}>
                                    <ParametersPanel />
                                </Resizable.Pane>

                                <Resizable.Handle withHandle />

                                <Resizable.Pane defaultSize={35}>
                                    <PartsPanel />
                                </Resizable.Pane>
                            </Resizable.PaneGroup>
                        </div>
                    </div>

                    <div
                        id="panel-b"
                        class="custom-scrollbar border-border bg-background-secondary/95 flex w-[300px] flex-col overflow-y-auto border-l"
                        inert={hideUI}
                    >
                        <div class="border-border bg-background-secondary/50 border-b">
                            <ModelInfoPanel onSwapVariant={selectModelVariant} />
                        </div>

                        <div class="grid grid-cols-2 gap-2 px-4 pt-3 pb-3">
                            {@render modelButtons()}
                        </div>

                        <hr class="border-border" />

                        <MotionControlsPanel onPlayMotion={playMotion} onReset={handleReset} />
                    </div>
                </div>
            </div>
        </div>

        <div class="pointer-events-none 2xl:hidden">
            <div
                class="pointer-events-auto fixed top-4 left-4 z-20 flex flex-row items-start gap-3 transition-opacity duration-600 md:hidden"
                style="opacity: {hideUI ? 0 : 1}; pointer-events: {hideUI ? 'none' : 'auto'};"
            >
                <div
                    class="flex [scrollbar-width:none]! flex-col gap-3 overflow-y-auto *:shrink-0"
                    style="max-height: calc(100dvh - 2rem - {drawerHeight}vh);"
                >
                    <ThemeToggle />
                    <ViewportControls hideChevronOnTablet={false} hideMobileChevron={true} bind:isBgMoveMode />
                </div>
                <FullscreenToggle />
            </div>

            <div
                class="pointer-events-auto fixed top-4 right-4 z-20 flex flex-col items-end gap-3 *:shrink-0"
                style="max-height: calc(100dvh - 2rem - {hasSidePanelLayout || hideUI ? 0 : drawerHeight}vh);"
            >
                <CanvasActions
                    {hideUI}
                    enableFlash={hideUIOnLoad}
                    otherVariantLabel={otherVariant && getDisplayVariant(otherVariant)}
                    onSwapVariant={handleSwapVariant}
                    onToggleUI={handleRevealToggle}
                    onAddLayer={handleAddLayer}
                />

                <div class="flex min-h-0 shrink! flex-col gap-3 *:shrink-0">
                    <BackgroundPicker
                        selectedId={backgroundPresetId}
                        status={backgroundStatus}
                        {hideUI}
                        onSelect={(preset) => bgManager?.setPreset(preset)}
                        onUpload={(file) => bgManager?.loadAndSetBackgroundFile(file)}
                    />
                    {#if bgHasImage}
                        <div class="flex min-h-0 shrink! flex-col gap-3 2xl:hidden">
                            <PanelControls {bgHasImage} bind:isBgMoveMode bind:bgZoom {bgManager} {hideUI} />
                        </div>
                    {/if}
                </div>
            </div>
        </div>

        <div
            class="absolute inset-x-0 bottom-0 z-30 flex transition-opacity duration-600 md:hidden"
            style="height: {drawerHeight}vh; opacity: {hideUI ? 0 : 1}; pointer-events: {hideUI ? 'none' : 'auto'};"
        >
            <div class="relative flex w-full flex-col">
                <Popover.Root>
                    <Popover.Trigger
                        class="fixed right-4 z-35 md:hidden"
                        style="bottom: calc({drawerHeight}vh + 1rem - 12px); opacity: {hideUI
                            ? 0
                            : 1}; pointer-events: {hideUI ? 'none' : 'auto'};"
                    >
                        {#snippet child({ props })}
                            <SpeedDrawButton {...props}>
                                <Info class="h-5 w-5" />
                            </SpeedDrawButton>
                        {/snippet}
                    </Popover.Trigger>
                    <Popover.Content
                        side="top"
                        align="end"
                        sideOffset={12}
                        collisionPadding={16}
                        class="border-border bg-background-secondary/95 custom-scrollbar max-h-(--bits-popover-content-available-height) w-[calc(100vw-2rem)] overflow-y-auto overscroll-contain border"
                    >
                        <GunPageHeader {baseHost} />
                    </Popover.Content>
                </Popover.Root>

                <ResizeHandle
                    onDragStart={handleDragStart}
                    onDrag={handleDrag}
                    onDragEnd={handleDragEnd}
                    onDoubleClick={handleDoubleClick}
                />
                <TabbedPanel bind:activeTab>
                    {#if activeTab === 'info'}
                        <div class="custom-scrollbar flex h-full flex-col overflow-hidden">
                            <ModelFilters onSelectModel={selectModelVariant} />
                            <ModelList
                                {models}
                                onSelectModel={selectModelVariant}
                                onAddModel={handleAddModel}
                                formatVariant={getDisplayVariant}
                                isMobileTablet={true}
                            />
                        </div>
                    {:else if activeTab === 'motions'}
                        {@render compactMotionsTab()}
                    {:else if activeTab === 'params'}
                        <div class="h-full overflow-hidden">
                            <ParametersPanel />
                        </div>
                    {:else if activeTab === 'parts'}
                        <div class="h-full overflow-hidden">
                            <PartsPanel />
                        </div>
                    {/if}
                </TabbedPanel>
            </div>
        </div>
    </div>
</div>

<style>
    #panel-a,
    #panel-b {
        contain: layout style paint;
    }

    :global(.custom-scrollbar::-webkit-scrollbar) {
        width: 6px;
    }
    :global(.custom-scrollbar::-webkit-scrollbar-track) {
        background: transparent;
    }
    :global(.custom-scrollbar::-webkit-scrollbar-thumb) {
        background: var(--color-background-tertiary);
        border-radius: 3px;
    }
    :global(.custom-scrollbar::-webkit-scrollbar-thumb:hover) {
        background: var(--color-foreground-tertiary);
    }

    :global(.user-select-none) {
        user-select: none;
        -webkit-user-select: none;
        -moz-user-select: none;
        -ms-user-select: none;
        pointer-events: none;
    }

    :global(#stats) {
        position: fixed !important;
        top: 0 !important;
        left: 50% !important;
        right: auto !important;
        bottom: auto !important;
        margin: 0 !important;
        padding: 0 !important;
        transform: translateX(-50%) !important;
        z-index: 9999 !important;
    }
</style>
