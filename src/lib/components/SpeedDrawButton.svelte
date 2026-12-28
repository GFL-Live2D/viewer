<!--
@component
Pass only layout classes. Use inside `Popover.Trigger` through the `child` snippet.
-->
<script lang="ts">
    import { cn } from '#lib/utils.js';
    import type { HTMLButtonAttributes } from 'svelte/elements';

    let {
        onclick,
        title,
        ariaLabel,
        ariaPressed = undefined,
        isActive = false,
        children,
        class: className,
        ...restProps
    }: Omit<HTMLButtonAttributes, 'class'> & {
        ariaLabel?: string;
        ariaPressed?: boolean;
        isActive?: boolean;
        class?: string;
    } = $props();
</script>

<button
    {onclick}
    {title}
    aria-label={ariaLabel}
    aria-pressed={ariaPressed}
    data-state={isActive ? 'on' : 'off'}
    class={cn(
        'border-border speed-draw-button flex h-10 w-10 items-center justify-center rounded-lg border shadow-lg transition',
        isActive
            ? 'border-accent bg-accent text-accent-foreground'
            : 'bg-background-secondary/95 text-foreground-tertiary',
        className,
    )}
    {...restProps}
>
    {@render children?.()}
</button>
