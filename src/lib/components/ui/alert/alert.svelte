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
    data-slot="alert"
    role="alert"
    class={cn(
        'border-border bg-background-secondary/95 text-foreground [&>svg]:text-foreground-tertiary relative flex w-full items-center gap-3 rounded-lg border px-3 py-2 text-sm [&>svg]:size-5 [&>svg]:shrink-0',
        className,
    )}
    {...restProps}
>
    {@render children?.()}
</div>
