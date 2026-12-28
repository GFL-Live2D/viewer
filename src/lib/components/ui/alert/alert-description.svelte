<script lang="ts">
    import type { HTMLAttributes } from 'svelte/elements';
    import { cn, type WithElementRef } from '#lib/utils.js';

    let {
        ref = $bindable(null),
        class: className,
        children,
        ...restProps
    }: WithElementRef<Omit<HTMLAttributes<HTMLDivElement>, 'class'>> & { class?: string } = $props();
</script>

<div
    bind:this={ref}
    data-slot="alert-description"
    class={cn('min-w-0 flex-1 wrap-anywhere', className)}
    {...restProps}
>
    {@render children?.()}
</div>
