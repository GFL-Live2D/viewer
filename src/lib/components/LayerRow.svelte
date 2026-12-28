<script lang="ts">
    import { createSortable } from '@dnd-kit/svelte/sortable';
    import { Eye, EyeOff, GripVertical, RotateCcw, TriangleAlert } from '@lucide/svelte';
    import GunNameDisplay from '#lib/components/GunNameDisplay.svelte';
    import { ModelLoadingState, type Live2DLayer } from '#lib/live2d/Live2DController.svelte.ts';
    import { displayVariant } from '#lib/modelSelection.ts';
    import type { ViewerLayer } from '#lib/stores/layers.ts';

    let {
        layer,
        row,
        runtime,
        name,
        isActive,
        isOnly,
        onSelect,
        onToggleVisible,
        onRemove,
        onRetry,
        onMove,
    }: {
        layer: ViewerLayer;
        row: number;
        runtime: Live2DLayer | undefined;
        name: string;
        isActive: boolean;
        isOnly: boolean;
        onSelect: () => void;
        onToggleVisible: () => void;
        onRemove: () => void;
        onRetry: () => void;
        onMove: (step: number) => void;
    } = $props();

    const sortable = createSortable({
        get id() {
            return layer.id;
        },
        get index() {
            return row;
        },
        get disabled() {
            return isOnly;
        },
    });

    const actionClass =
        'text-foreground-tertiary hover:text-foreground flex h-14 w-9 shrink-0 items-center justify-center transition-colors lg:w-10';

    let isEmpty = $derived(!layer.entry);
    let isLoading = $derived(!isEmpty && runtime?.state.loading === ModelLoadingState.LOADING);
    let isError = $derived(!isEmpty && runtime?.state.loading === ModelLoadingState.ERROR);

    let detail = $derived.by(() => {
        if (!layer.entry) return 'Choose one from the model list';
        if (isError) return runtime?.state.error ?? 'Could not load';
        if (isLoading) return runtime?.state.loadingStep || 'Loading';
        const variant = displayVariant(layer.variant);
        return [layer.entry.costumeName, variant === 'normal' ? '' : variant].filter(Boolean).join(', ');
    });

    function handleKeydown(e: KeyboardEvent) {
        if (e.altKey && (e.key === 'ArrowUp' || e.key === 'ArrowDown')) {
            e.preventDefault();
            onMove(e.key === 'ArrowUp' ? -1 : 1);
        } else if (e.key === 'Delete' && !isOnly) {
            e.preventDefault();
            onRemove();
        }
    }
</script>

{#snippet statusIcon()}
    {#if isLoading}
        <span class="spinner" style="width: 1rem; height: 1rem;"></span>
    {:else if isError}
        <TriangleAlert class="h-4 w-4 text-amber-500" />
    {:else}
        <GripVertical class="h-5 w-5" />
    {/if}
{/snippet}

<div
    {@attach isOnly ? undefined : sortable.attach}
    class={[sortable.isDragSource && 'shadow-lg']}
    style:background={sortable.isDragSource ? 'var(--color-background-secondary)' : undefined}
>
    <div
        class={['list-row flex h-14 items-center border-b transition-colors duration-200', { 'is-selected': isActive }]}
    >
        {#if !isOnly}
            <button
                {@attach sortable.attachHandle}
                class={[
                    'flex h-14 w-8 shrink-0 cursor-grab touch-none items-center justify-center transition-colors lg:w-10',
                    isActive ? 'text-accent' : 'text-foreground-tertiary hover:text-foreground',
                ]}
                title="Drag to reorder (Keyboard: Alt+Up, Alt+Down)"
                aria-label={isEmpty ? 'Reorder empty layer' : `Reorder ${name}`}
            >
                {@render statusIcon()}
            </button>
        {:else if isLoading || isError}
            <div class="flex h-14 w-8 shrink-0 items-center justify-center lg:w-10">{@render statusIcon()}</div>
        {/if}

        <button
            data-layer-select={layer.id}
            onclick={onSelect}
            onkeydown={handleKeydown}
            aria-current={isActive}
            title={[name, detail].filter(Boolean).join(', ')}
            class={[
                'list-row-select flex h-14 min-w-0 flex-1 flex-col justify-center text-left transition',
                isOnly && !isLoading && !isError && 'pl-3',
                isEmpty && 'pr-3',
                !layer.visible && 'opacity-50',
            ]}
        >
            <span
                class="block w-full truncate text-base leading-5 font-semibold {isEmpty
                    ? 'text-foreground-tertiary'
                    : 'text-foreground'}"
            >
                {#if isEmpty}Pick a model{:else}<GunNameDisplay {name} iconSize="h-4 w-4" />{/if}
            </span>
            {#if detail}
                <span class="text-foreground-secondary block w-full truncate text-sm leading-5">{detail}</span>
            {/if}
        </button>

        {#if isError}
            <button onclick={onRetry} class={actionClass} title="Retry" aria-label="Retry loading {name}">
                <RotateCcw class="h-5 w-5" />
            </button>
        {:else if !isEmpty}
            <button
                onclick={onToggleVisible}
                class={actionClass}
                title={layer.visible ? 'Hide' : 'Show'}
                aria-label={layer.visible ? `Hide ${name}` : `Show ${name}`}
            >
                {#if layer.visible}<Eye class="h-5 w-5" />{:else}<EyeOff class="h-5 w-5" />{/if}
            </button>
        {/if}
    </div>
</div>
