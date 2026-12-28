<script lang="ts">
    import {
        selectedCharacterEntry,
        selectedModel,
        selectedVariant,
        modelNames,
        variantsByModel,
    } from '#lib/stores/gun-page.ts';
    import { displayVariant, otherVariantOf } from '#lib/modelSelection.ts';
    import CopyLinkButton from '#lib/components/CopyLinkButton.svelte';
    import GunNameDisplay from '#lib/components/GunNameDisplay.svelte';
    import { ArrowLeftRight } from '@lucide/svelte';

    let {
        onSwapVariant = (modelId: string, variant: string) => {},
    }: {
        onSwapVariant?: (modelId: string, variant: string) => void;
    } = $props();

    let selectedModelName = $derived.by(() => {
        const entry = $selectedCharacterEntry;
        if (!entry) return '';
        return $modelNames[entry.id] || entry.code || entry.id || '';
    });

    let currentDisplayVariant = $derived($selectedVariant ? displayVariant($selectedVariant) : '');

    let otherVariant = $derived(otherVariantOf($selectedCharacterEntry, $selectedVariant, $variantsByModel));

    function handleSwapVariant() {
        const entry = $selectedCharacterEntry;
        if (!entry || !otherVariant) return;
        onSwapVariant(entry.id, otherVariant);
    }
</script>

<div class="group @container relative flex flex-col overflow-hidden select-text">
    <div class="relative flex-1 p-4">
        <div class="space-y-3">
            <div class="flex items-start gap-0">
                <h2
                    class="text-foreground flex min-w-0 flex-1 flex-wrap items-center gap-3 font-semibold tracking-tight"
                    style="font-size: clamp(1.25rem, 6cqw + 0.5rem, 2.25rem);"
                >
                    <span class="min-w-0">
                        <GunNameDisplay
                            name={selectedModelName ||
                                $selectedCharacterEntry?.code ||
                                $selectedModel ||
                                'Select Model'}
                            iconSize="h-6 w-6 ml-1"
                            iconColor="#F05A1C"
                        />
                    </span>

                    <CopyLinkButton />
                </h2>
            </div>

            <div class="text-md space-y-2.5">
                {#if $selectedCharacterEntry?.costumeName}
                    <div class="text-accent flex min-w-0 gap-3">
                        <div class="flex w-4 shrink-0 justify-center self-stretch">
                            <div
                                class="my-0.5 w-0.5"
                                style="background: linear-gradient(to bottom, var(--color-accent-secondary), var(--color-accent));"
                            ></div>
                        </div>
                        <span class="min-w-0 flex-1 py-0.5 leading-tight font-bold wrap-anywhere"
                            >{$selectedCharacterEntry.costumeName}</span
                        >
                    </div>
                {/if}
                {#if $selectedCharacterEntry?.code}
                    <div class="text-foreground-tertiary flex gap-3">
                        <div class="flex w-4 shrink-0 justify-center self-stretch">
                            <div class="my-0.5 w-0.5" style="background: var(--text-tertiary);"></div>
                        </div>
                        <span class="py-0.5 font-mono text-sm leading-tight font-medium tracking-widest uppercase"
                            >{$selectedCharacterEntry.code}</span
                        >
                    </div>
                {/if}
                {#if otherVariant}
                    <button
                        onclick={handleSwapVariant}
                        class="text-foreground-secondary hover:text-foreground hover:bg-background-tertiary -mx-3 -my-1.5 flex w-[calc(100%+1.5rem)] items-center gap-3 rounded px-3 py-1.5 text-left transition-colors"
                        title="Switch to {displayVariant(otherVariant)}"
                        aria-label="Switch variant"
                    >
                        <div class="flex w-4 shrink-0 justify-center">
                            <ArrowLeftRight class="h-3.5 w-3.5" />
                        </div>
                        <span class="py-0.5 font-mono text-sm leading-tight font-medium tracking-widest uppercase"
                            >{currentDisplayVariant}</span
                        >
                    </button>
                {:else if currentDisplayVariant}
                    <div class="text-foreground-secondary flex gap-3">
                        <div class="w-4 shrink-0"></div>
                        <span class="py-0.5 font-mono text-sm leading-tight font-medium tracking-widest uppercase"
                            >{currentDisplayVariant}</span
                        >
                    </div>
                {/if}
            </div>
        </div>
    </div>
</div>
