<script lang="ts">
    import { ImageOff, Images, ImageUp, LoaderCircle, SquareArrowOutUpRight, X } from '@lucide/svelte';
    import PanelButton, { panelButtonVariants } from '#lib/components/PanelButton.svelte';
    import PanelIconButton from '#lib/components/PanelIconButton.svelte';
    import SpeedDrawButton from '#lib/components/SpeedDrawButton.svelte';
    import * as Dialog from '#lib/components/ui/dialog/index.ts';
    import * as Popover from '#lib/components/ui/popover/index.ts';
    import { Skeleton } from '#lib/components/ui/skeleton/index.ts';
    import * as ToggleGroup from '#lib/components/ui/toggle-group/index.ts';
    import { loadBackgrounds, type BackgroundPreset } from '#lib/backgrounds.ts';
    import type { BackgroundStatus } from '#lib/components/BackgroundManager.svelte';

    let {
        selectedId = '',
        status = 'idle',
        hideUI = false,
        onSelect,
        onUpload,
    }: {
        selectedId?: string;
        status?: BackgroundStatus;
        hideUI?: boolean;
        onSelect: (preset: BackgroundPreset) => void;
        onUpload: (file: File) => void;
    } = $props();

    const PILL_WIDTHS = ['w-24', 'w-28', 'w-22', 'w-15', 'w-24', 'w-28', 'w-32', 'w-20'];
    const TILE_COUNT = 9;

    let isOpen = $state(false);
    let isExpanded = $state(false);
    let fileInput = $state<HTMLInputElement>();
    let backgrounds = $state.raw<BackgroundPreset[]>([]);
    let isLoading = $state(false);
    let chosenGroup = $state('');
    let failedThumbnails = $state<Record<string, boolean>>({});
    let loadedThumbnails = $state<Record<string, boolean>>({});

    let groups = $derived([...new Set(backgrounds.map((preset) => preset.group))]);
    let activeGroup = $derived(chosenGroup || groups[0]);
    let visiblePresets = $derived(backgrounds.filter((preset) => preset.group === activeGroup));

    async function refresh(open: boolean) {
        if (!open) return;
        failedThumbnails = {};
        isLoading = backgrounds.length === 0;
        backgrounds = await loadBackgrounds().catch(() => []);
        isLoading = false;
    }

    $effect(() => {
        if (!hideUI) return;
        isOpen = false;
        isExpanded = false;
    });

    /** Select a preset category while ignoring deselection */
    function chooseGroup(group: string) {
        if (group) chosenGroup = group;
    }

    function expand() {
        isOpen = false;
        isExpanded = true;
    }

    function select(preset: BackgroundPreset) {
        onSelect(preset);
        isExpanded = false;
    }

    function handleUpload(e: Event & { currentTarget: HTMLInputElement }) {
        const file = e.currentTarget.files?.[0];
        e.currentTarget.value = '';
        if (!file) return;
        onUpload(file);
        isOpen = false;
        isExpanded = false;
    }
</script>

<input
    bind:this={fileInput}
    type="file"
    accept="image/*,video/*"
    onchange={handleUpload}
    class="hidden"
    aria-label="Select background image or video file"
/>

{#snippet menu(expanded: boolean)}
    {@const gridClass = [
        'grid gap-3',
        expanded ? 'grid-cols-[repeat(auto-fill,minmax(min(22rem,100%),1fr))]' : 'grid-cols-2 sm:grid-cols-3',
    ]}
    <div class="border-border flex flex-wrap items-start justify-end gap-2 border-b p-3 sm:flex-nowrap">
        <ToggleGroup.Root
            type="single"
            bind:value={() => activeGroup ?? '', chooseGroup}
            spacing={2}
            class="order-last w-full min-w-0 flex-wrap gap-2 sm:order-none sm:w-auto sm:flex-1"
            aria-label="Background categories"
        >
            {#if isLoading}
                {#each PILL_WIDTHS as width, i (i)}
                    <Skeleton class={['h-10 rounded-lg', width]} />
                {/each}
            {/if}
            {#each groups as group (group)}
                <ToggleGroup.Item
                    value={group}
                    class={panelButtonVariants({
                        isActive: activeGroup === group,
                        class: 'h-10 rounded-lg px-4 text-sm',
                    })}
                >
                    {group}
                </ToggleGroup.Item>
            {/each}
        </ToggleGroup.Root>
        <PanelIconButton
            onclick={() => fileInput?.click()}
            class="h-10 w-10 rounded-lg"
            title="Upload image or video"
            aria-label="Upload background image or video"
        >
            <ImageUp class="h-5 w-5" />
        </PanelIconButton>
        {#if expanded}
            <Dialog.Close title="Close" aria-label="Close background menu">
                {#snippet child({ props })}
                    <PanelIconButton {...props} class="h-10 w-10 rounded-lg">
                        <X class="h-5 w-5" />
                    </PanelIconButton>
                {/snippet}
            </Dialog.Close>
        {:else}
            <PanelIconButton
                onclick={expand}
                class="h-10 w-10 rounded-lg"
                title="Open full screen"
                aria-label="Open background menu full screen"
            >
                <SquareArrowOutUpRight class="h-5 w-5" />
            </PanelIconButton>
        {/if}
    </div>

    {#key activeGroup}
        <div class={['custom-scrollbar min-h-0 overflow-y-auto p-3', expanded && 'flex-1']}>
            {#if isLoading}
                <div role="status" aria-label="Loading backgrounds" class={gridClass}>
                    {#each { length: TILE_COUNT }, i (i)}
                        <Skeleton class="rounded-lg pt-[56.25%]" />
                    {/each}
                </div>
            {:else if visiblePresets.length === 0}
                <div class="flex h-full min-h-48 flex-col items-center justify-center gap-3">
                    <div role="status" class="text-foreground-tertiary flex flex-col items-center gap-2 text-sm">
                        <ImageOff class="h-8 w-8" />
                        No images in database
                    </div>
                    <PanelButton onclick={() => fileInput?.click()} class="h-10 rounded-lg px-4 text-sm">
                        Upload file
                    </PanelButton>
                </div>
            {:else}
                <div class={gridClass}>
                    {#each visiblePresets as preset (preset.id)}
                        <button
                            onclick={() => select(preset)}
                            aria-pressed={preset.id === selectedId}
                            title={preset.name}
                            aria-label={preset.name}
                            class={[
                                'bg-background-tertiary hover:border-accent relative block w-full overflow-hidden rounded-lg border pt-[56.25%] transition-colors',
                                preset.id === selectedId ? 'border-accent ring-accent ring-1' : 'border-border',
                            ]}
                        >
                            {#if !failedThumbnails[preset.id]}
                                {#if !loadedThumbnails[preset.id]}
                                    <Skeleton class="absolute inset-0 rounded-none" />
                                {/if}
                                <img
                                    src={preset.thumbnail}
                                    alt=""
                                    loading="lazy"
                                    decoding="async"
                                    crossorigin="anonymous"
                                    onload={() => (loadedThumbnails[preset.id] = true)}
                                    onerror={() => (failedThumbnails[preset.id] = true)}
                                    class="absolute inset-0 h-full w-full scale-105 object-cover"
                                />
                            {:else}
                                <span
                                    class="text-foreground-tertiary absolute inset-0 flex flex-col items-center justify-center gap-1 text-xs"
                                >
                                    <ImageOff class="h-5 w-5" />
                                    No preview
                                </span>
                            {/if}
                            <span
                                class="absolute inset-x-0 bottom-0 flex justify-between gap-2 bg-black/60 px-2 py-1 text-xs text-white"
                            >
                                <span class="truncate">{preset.name}</span>
                                <span class="shrink-0 text-white/60">{preset.id}</span>
                            </span>
                            {#if preset.id === selectedId && status === 'loading'}
                                <span class="absolute inset-0 flex items-center justify-center bg-black/50 text-white">
                                    <LoaderCircle class="h-5 w-5 animate-spin" />
                                </span>
                            {/if}
                        </button>
                    {/each}
                </div>
            {/if}
        </div>
    {/key}
{/snippet}

<Popover.Root bind:open={isOpen} onOpenChange={refresh}>
    <div class={['transition-opacity duration-300', hideUI && 'pointer-events-none opacity-0']} inert={hideUI}>
        <Popover.Trigger title="Choose a game background" aria-label="Choose a game background">
            {#snippet child({ props })}
                <SpeedDrawButton {...props}>
                    <Images class="h-5 w-5" />
                </SpeedDrawButton>
            {/snippet}
        </Popover.Trigger>
    </div>
    <Popover.Content
        align="end"
        sideOffset={12}
        collisionPadding={16}
        class="interactive border-border bg-background-secondary/95 flex max-h-[min(var(--bits-popover-content-available-height),44rem)] w-[min(38rem,calc(100vw-2rem))] flex-col gap-0 overflow-hidden border p-0"
    >
        {@render menu(false)}
    </Popover.Content>
</Popover.Root>

<Dialog.Root bind:open={isExpanded}>
    <Dialog.Content class="interactive" overlayProps={{ class: 'interactive' }}>
        <Dialog.Title class="sr-only">Choose a background</Dialog.Title>
        {@render menu(true)}
    </Dialog.Content>
</Dialog.Root>
