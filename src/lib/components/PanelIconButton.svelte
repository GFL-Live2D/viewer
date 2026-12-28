<!--
@component
Use inside `Dialog.Close` through the `child` snippet.
-->
<script lang="ts">
    import { cn } from '#lib/utils.js';
    import type { HTMLButtonAttributes } from 'svelte/elements';

    let {
        children,
        class: className,
        ...restProps
    }: Omit<HTMLButtonAttributes, 'class'> & { class?: string } = $props();
</script>

<button
    class={cn(
        'text-foreground-tertiary hover:bg-background-tertiary hover:text-foreground flex h-7 w-7 shrink-0 items-center justify-center rounded transition-colors',
        className,
    )}
    {...restProps}
>
    {@render children?.()}
</button>
