<script lang="ts">
    import { Dialog as DialogPrimitive } from 'bits-ui';
    import DialogPortal from './dialog-portal.svelte';
    import DialogOverlay from './dialog-overlay.svelte';
    import { cn, type WithoutChildrenOrChild } from '#lib/utils.js';
    import type { ComponentProps } from 'svelte';

    let {
        ref = $bindable(null),
        class: className,
        portalProps,
        overlayProps,
        ...restProps
    }: DialogPrimitive.ContentProps & {
        portalProps?: WithoutChildrenOrChild<ComponentProps<typeof DialogPortal>>;
        overlayProps?: WithoutChildrenOrChild<ComponentProps<typeof DialogOverlay>>;
    } = $props();
</script>

<DialogPortal {...portalProps}>
    <DialogOverlay {...overlayProps} />
    <DialogPrimitive.Content
        bind:ref
        data-slot="dialog-content"
        class={cn(
            'border-border bg-background-secondary/95 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 fixed inset-3 z-50 flex flex-col overflow-hidden rounded-lg border shadow-lg outline-hidden sm:inset-6',
            className,
        )}
        {...restProps}
    />
</DialogPortal>
