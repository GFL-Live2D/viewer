<script lang="ts">
    import { tick, type ComponentProps } from 'svelte';
    import { flip } from 'svelte/animate';
    import { slide } from 'svelte/transition';
    import { RestrictToVerticalAxis } from '@dnd-kit/abstract/modifiers';
    import { Accessibility, KeyboardSensor, PointerActivationConstraints, PointerSensor } from '@dnd-kit/dom';
    import { RestrictToElement } from '@dnd-kit/dom/modifiers';
    import { DragDropProvider } from '@dnd-kit/svelte';
    import { Copy, Plus, Trash2 } from '@lucide/svelte';
    import LayerRow from '#lib/components/LayerRow.svelte';
    import { getControllerContext } from '#lib/live2d/controllerContext.ts';
    import { modelNames } from '#lib/stores/gun-page.ts';
    import {
        activeLayer,
        activeLayerId,
        duplicateActiveLayer,
        layers,
        moveLayer,
        reloadLayer,
        removeLayer,
        setActiveLayer,
        toggleLayerVisible,
        type ViewerLayer,
    } from '#lib/stores/layers.ts';

    let { id, isOpen, onAdd }: { id: string; isOpen: boolean; onAdd: () => void } = $props();

    type DragHandlers = ComponentProps<typeof DragDropProvider>;

    const DUPLICATE_OFFSET = 40;
    const footerClass =
        'bg-background-tertiary/50 text-foreground-secondary hover:bg-background-tertiary hover:text-foreground disabled:bg-background disabled:text-foreground-tertiary/60 flex h-12 flex-1 items-center justify-center transition-colors disabled:pointer-events-none';

    const controller = getControllerContext();

    let card = $state<HTMLElement>();
    let list = $state<HTMLElement>();
    let dragStartRow = $state<number | null>(null);
    let announcement = $state('');
    let frontToBack = $derived($layers.toReversed());

    function nameOf(layer: ViewerLayer) {
        return layer.entry ? $modelNames[layer.entry.id] || layer.entry.code : '';
    }

    function rowOf(layerId: string | number) {
        return frontToBack.findIndex((layer) => layer.id === layerId);
    }

    function moveToRow(layerId: string, row: number) {
        const target = Math.max(0, Math.min($layers.length - 1, row));
        const current = rowOf(layerId);
        if (current !== -1 && current !== target) moveLayer(layerId, $layers.length - 1 - target);
    }

    async function focusRow(layerId: string) {
        await tick();
        card?.querySelector<HTMLElement>(`[data-layer-select="${layerId}"]`)?.focus();
    }

    function moveBy(layer: ViewerLayer, step: number) {
        moveToRow(layer.id, rowOf(layer.id) + step);
        announcement = describe(layer.id);
        void focusRow(layer.id);
    }

    function remove(layer: ViewerLayer) {
        removeLayer(layer.id);
        void focusRow($activeLayerId);
    }

    function removeActive() {
        removeLayer($activeLayerId);
        if ($layers.length === 1) void focusRow($activeLayerId);
    }

    function duplicate() {
        const snapshot = $controller?.active.getSnapshot();
        duplicateActiveLayer(snapshot && { ...snapshot, offsetX: snapshot.offsetX + DUPLICATE_OFFSET });
    }

    const handleDragStart: DragHandlers['onDragStart'] = ({ operation }) => {
        if (operation.source) dragStartRow = rowOf(operation.source.id);
    };

    /**
     * Move the dragged row to the position it is over. The row is a popover, which the browser closes when its list item
     * moves, so it must be reopened or it disappears until dropped
     */
    const handleDragOver: DragHandlers['onDragOver'] = async ({ operation: { source, target } }) => {
        if (!source || !target || source.id === target.id) return;
        moveToRow(String(source.id), rowOf(target.id));
        await tick();
        const row = source.element;
        if (row instanceof HTMLElement && row.popover && !row.matches(':popover-open')) row.showPopover();
    };

    const handleDragEnd: DragHandlers['onDragEnd'] = async ({ operation, canceled }) => {
        if (canceled && operation.source && dragStartRow !== null) {
            moveToRow(String(operation.source.id), dragStartRow);
        }
        await tick();
        dragStartRow = null;
    };

    function describe(id: string | number, row = rowOf(id)) {
        const layer = $layers.find((l) => l.id === id);
        return `${(layer && nameOf(layer)) || 'Empty layer'}, ${row + 1} of ${$layers.length}`;
    }

    const sensors = [
        PointerSensor.configure({
            activationConstraints: () => [new PointerActivationConstraints.Distance({ value: 4 })],
        }),
        KeyboardSensor,
    ];

    const modifiers = [RestrictToVerticalAxis, RestrictToElement.configure({ element: () => list ?? null })];

    const accessibility = Accessibility.configure({
        screenReaderInstructions: {
            draggable: 'Press Space to pick up, the arrow keys to move, Space to drop, or Escape to cancel.',
        },
        announcements: {
            dragstart: ({ operation: { source } }) => (source ? `Picked up ${describe(source.id)}` : undefined),
            dragover: ({ operation: { source, target } }) =>
                source && target && source.id !== target.id ? describe(source.id, rowOf(target.id)) : undefined,
            dragend: ({ operation: { source }, canceled }) =>
                source ? (canceled ? 'Reorder cancelled' : `Dropped ${describe(source.id)}`) : undefined,
        },
    });
</script>

<section
    {id}
    bind:this={card}
    aria-label="Layers"
    inert={!isOpen}
    class={[
        'border-border bg-background-secondary/95 absolute top-full right-[52px] mt-3 w-56 overflow-hidden rounded-lg border shadow-lg transition-opacity duration-300 select-none lg:w-80',
        !isOpen && 'pointer-events-none opacity-0',
    ]}
>
    <DragDropProvider
        {sensors}
        {modifiers}
        plugins={(defaults) => [...defaults.filter((plugin) => plugin !== Accessibility), accessibility]}
        onDragStart={handleDragStart}
        onDragOver={handleDragOver}
        onDragEnd={handleDragEnd}
    >
        <ul bind:this={list} class="custom-scrollbar max-h-[30vh] overflow-x-hidden overflow-y-auto md:max-h-112">
            {#each frontToBack as layer, row (layer.id)}
                <li animate:flip={{ duration: dragStartRow === null ? 200 : 0 }} transition:slide={{ duration: 200 }}>
                    <LayerRow
                        {layer}
                        {row}
                        runtime={$controller?.getLayer(layer.id)}
                        name={nameOf(layer)}
                        isActive={layer.id === $activeLayerId}
                        isOnly={$layers.length === 1}
                        onSelect={() => setActiveLayer(layer.id)}
                        onToggleVisible={() => toggleLayerVisible(layer.id)}
                        onRemove={() => remove(layer)}
                        onRetry={() => reloadLayer(layer.id)}
                        onMove={(step) => moveBy(layer, step)}
                    />
                </li>
            {/each}
        </ul>
    </DragDropProvider>
    <div class="divide-border flex divide-x">
        <button
            onclick={onAdd}
            disabled={!$activeLayer.entry}
            class={footerClass}
            title="Add layer"
            aria-label="Add layer"
        >
            <Plus class="h-5 w-5" />
        </button>
        <button
            onclick={duplicate}
            disabled={!$activeLayer.entry}
            class={footerClass}
            title="Duplicate selected layer"
            aria-label="Duplicate selected layer"
        >
            <Copy class="h-5 w-5" />
        </button>
        <button
            onclick={removeActive}
            disabled={$layers.length === 1}
            class={footerClass}
            title="Remove selected layer (Keyboard: Delete)"
            aria-label="Remove selected layer"
        >
            <Trash2 class="h-5 w-5" />
        </button>
    </div>
    <span class="sr-only" aria-live="polite">{announcement}</span>
</section>
