<script lang="ts">
    import { PanelBottomOpen, SquareDashed, PanelLeftRightDashed, PanelLeftDashed } from '@lucide/svelte';
    import { onMount } from 'svelte';

    let {
        isVisible = true,
        enableFlash = true,
        variant = 'responsive',
        onToggle = () => {},
    } = $props<{
        isVisible: boolean;
        enableFlash?: boolean;
        variant?: 'responsive' | 'desktop';
        onToggle: () => void;
    }>();

    let isHidden = $state(false);
    let isFlashing = $state(false);
    let isHovered = $state(false);
    let fadeTimer: NodeJS.Timeout;

    function resetButtonFadeTimer() {
        clearTimeout(fadeTimer);
        isHidden = false;

        if (isHovered || isVisible) return;

        fadeTimer = setTimeout(() => {
            isHidden = true;
        }, 3000);
    }

    function handleClick() {
        onToggle();
    }

    function handleMouseEnter() {
        isHovered = true;
        resetButtonFadeTimer();
    }

    function handleMouseLeave() {
        isHovered = false;
        resetButtonFadeTimer();
    }

    function handleTouchStart(e: TouchEvent) {
        resetButtonFadeTimer();
    }

    $effect(() => {
        isHidden = false;
        resetButtonFadeTimer();
        return () => clearTimeout(fadeTimer);
    });

    onMount(() => {
        const introTimer = setTimeout(() => {
            if (isHovered) return;

            if (enableFlash) {
                isFlashing = true;
            }

            setTimeout(() => {
                isFlashing = false;
            }, 1100);

            setTimeout(() => {
                resetButtonFadeTimer();
            }, 3000);
        }, 1500);

        return () => clearTimeout(introTimer);
    });
</script>

<div
    role="presentation"
    class="pointer-events-auto relative flex h-10 w-10 items-center justify-center"
    onmouseenter={handleMouseEnter}
    onmouseleave={handleMouseLeave}
    ontouchstart={handleTouchStart}
>
    <button
        onclick={handleClick}
        class={[
            'border-border bg-background-secondary/95 text-foreground-secondary hover:border-accent hover:bg-accent/10 hover:text-foreground relative flex h-10 w-10 items-center justify-center rounded-lg border shadow-lg transition-all duration-500',
            { flash: isFlashing, 'opacity-0 pointer-events-none': isHidden },
        ]}
        title={isVisible ? 'Hide panels' : 'Show panels'}
        aria-label={isVisible ? 'Hide panels' : 'Show panels'}
    >
        {#if isVisible}
            <SquareDashed class="h-5 w-5" />
        {:else if variant === 'responsive'}
            <PanelBottomOpen class="block h-5 w-5 md:hidden" />

            <PanelLeftDashed class="hidden h-5 w-5 md:block" />
        {:else if variant === 'desktop'}
            <PanelLeftRightDashed class="h-5 w-5" />
        {/if}
    </button>
</div>

<style>
    .flash {
        animation: flash-glow 1s cubic-bezier(0.22, 1, 0.36, 1);
    }

    @keyframes flash-glow {
        0% {
            box-shadow: 0 0 0 0 var(--color-accent);
            transform: scale(1);
            background-color: var(--color-background-secondary);
            border-color: var(--color-border);
        }
        30% {
            box-shadow: 0 0 20px 5px var(--color-accent);
            transform: scale(1.15);
            background-color: var(--color-background-tertiary);
            border-color: var(--color-foreground);
            color: var(--color-foreground);
        }
        100% {
            box-shadow: 0 0 0 0 var(--color-accent);
            transform: scale(1);
            background-color: var(--color-background-secondary);
            border-color: var(--color-border);
        }
    }
</style>
