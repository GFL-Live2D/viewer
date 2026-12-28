<script lang="ts">
    import type { HTMLInputAttributes } from 'svelte/elements';

    let {
        orientation = 'horizontal',
        min,
        max,
        step,
        value,
        ...restProps
    }: Omit<HTMLInputAttributes, 'type' | 'class' | 'style'> & {
        orientation?: 'horizontal' | 'vertical';
    } = $props();

    let isVertical = $derived(orientation === 'vertical');
</script>

<input
    type="range"
    {min}
    {max}
    {step}
    {value}
    class={isVertical
        ? 'zoom-slider bg-background-tertiary accent-accent min-h-0 w-1 flex-1 cursor-pointer appearance-none rounded-lg'
        : 'range-slider block'}
    style={isVertical ? 'writing-mode: vertical-lr; direction: rtl;' : undefined}
    {...restProps}
/>
