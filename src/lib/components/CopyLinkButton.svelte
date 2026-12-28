<script lang="ts">
    import { onDestroy } from 'svelte';
    import { Check, Link } from '@lucide/svelte';
    import { copyShareLink, displayVariant } from '#lib/modelSelection.ts';
    import { selectedCharacterEntry, selectedVariant, subdomain, subdomainMode } from '#lib/stores/gun-page.ts';

    let isCopied = $state(false);
    let copiedTimeout: ReturnType<typeof setTimeout> | undefined;

    async function handleCopy() {
        const copied = await copyShareLink($selectedCharacterEntry, {
            subdomainMode: $subdomainMode,
            subdomain: $subdomain,
            variant: $selectedVariant ? displayVariant($selectedVariant) : '',
        });
        if (!copied) return;

        isCopied = true;
        clearTimeout(copiedTimeout);
        copiedTimeout = setTimeout(() => (isCopied = false), 2000);
    }

    onDestroy(() => clearTimeout(copiedTimeout));
</script>

<button
    onclick={handleCopy}
    class="text-foreground-tertiary hover:text-foreground bg-background-secondary/50 hover:bg-background-tertiary flex h-8 w-8 shrink-0 items-center justify-center self-center rounded-lg transition-all duration-200 active:scale-95"
    title="Copy direct link"
    aria-label="Copy direct link"
>
    {#if isCopied}
        <Check class="h-4 w-4 text-emerald-500" />
    {:else}
        <Link class="h-4 w-4" />
    {/if}
</button>
