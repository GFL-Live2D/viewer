<!--
@component
Pass only size, shape and layout classes. `panelButtonVariants` gives links and `ui/` items the same look.
-->
<script lang="ts" module>
    import { tv } from 'tailwind-variants';

    export const panelButtonVariants = tv({
        base: 'shrink-0 rounded border text-xs font-medium transition',
        variants: {
            isActive: {
                true: 'border-accent bg-accent hover:bg-accent text-accent-foreground hover:text-accent-foreground',
                false: 'border-border bg-background-tertiary text-foreground-secondary hover:border-accent hover:bg-background-secondary hover:text-foreground',
            },
        },
        defaultVariants: {
            isActive: false,
        },
    });
</script>

<script lang="ts">
    import type { HTMLButtonAttributes } from 'svelte/elements';

    let {
        isActive = false,
        children,
        class: className,
        ...restProps
    }: Omit<HTMLButtonAttributes, 'class'> & { isActive?: boolean; class?: string } = $props();
</script>

<button class={panelButtonVariants({ isActive, class: className })} {...restProps}>
    {@render children?.()}
</button>
