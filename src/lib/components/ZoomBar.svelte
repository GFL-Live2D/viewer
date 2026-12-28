<script lang="ts">
    import { Minus, Plus } from '@lucide/svelte';
    import RangeSlider from '#lib/components/RangeSlider.svelte';
    import SpeedDrawIconButton from '#lib/components/SpeedDrawIconButton.svelte';

    let {
        target,
        min,
        max,
        step,
        value,
        hasShortcut = false,
        onInput,
        onStep,
    }: {
        /** Name of what the bar zooms for its tooltips */
        target: string;
        min: number;
        max: number;
        step: number;
        value: number;
        hasShortcut?: boolean;
        onInput: (value: number) => void;
        onStep: (delta: number) => void;
    } = $props();
</script>

<div
    class="border-border bg-background-secondary/95 flex h-64 min-h-32 w-10 shrink! flex-col items-center justify-center gap-1 rounded-lg border py-3 shadow-lg"
>
    <SpeedDrawIconButton
        onclick={() => onStep(step)}
        title="Increase {target} zoom{hasShortcut ? ' (Keyboard: +)' : ''}"
        ariaLabel="Increase {target} zoom"
        class="mb-2 shrink-0"
    >
        <Plus class="text-foreground-tertiary h-4 w-4" />
    </SpeedDrawIconButton>
    <RangeSlider
        orientation="vertical"
        {min}
        {max}
        {step}
        {value}
        oninput={(e) => onInput(parseFloat(e.currentTarget.value))}
        title="Zoom level of the {target}"
        aria-label="Zoom level of the {target}"
    />
    <SpeedDrawIconButton
        onclick={() => onStep(-step)}
        title="Decrease {target} zoom{hasShortcut ? ' (Keyboard: -)' : ''}"
        ariaLabel="Decrease {target} zoom"
        class="mt-2 shrink-0"
    >
        <Minus class="text-foreground-tertiary h-4 w-4" />
    </SpeedDrawIconButton>
</div>
