import { derived, get, writable } from 'svelte/store';
import type { Live2DModelIndex } from '#lib/model-data/live2d.ts';
import type { Live2DLayerSnapshot } from '#lib/live2d/types.ts';

/**
 * A layer that waits for a model to be picked while its entry is null
 */
export interface ViewerLayer {
    id: string;
    entry: Live2DModelIndex | null;
    variant: string;
    visible: boolean;
    revision: number;
    snapshot?: Live2DLayerSnapshot;
}

interface LayerScene {
    layers: ViewerLayer[];
    activeId: string;
}

let layerCount = 0;

function createLayer(fields: Partial<ViewerLayer> = {}): ViewerLayer {
    return { entry: null, variant: '', visible: true, revision: 0, ...fields, id: `layer-${++layerCount}` };
}

function createScene(): LayerScene {
    const layer = createLayer();
    return { layers: [layer], activeId: layer.id };
}

const scene = writable<LayerScene>(createScene());

/**
 * Layers from back to front with always at least one
 */
export const layers = derived(scene, ($scene) => $scene.layers);
export const activeLayerId = derived(scene, ($scene) => $scene.activeId);
export const activeLayer = derived(scene, ($scene) => $scene.layers.find((l) => l.id === $scene.activeId)!);

function activate({ layers }: LayerScene, activeId: string): LayerScene {
    return { layers: layers.filter((l) => l.entry || l.id === activeId), activeId };
}

function insertActive(current: LayerScene, layer: ViewerLayer, index: number): LayerScene {
    return activate({ ...current, layers: current.layers.toSpliced(index, 0, layer) }, layer.id);
}

function patchLayer(id: string, patch: (layer: ViewerLayer) => Partial<ViewerLayer>) {
    scene.update((current) => ({
        ...current,
        layers: current.layers.map((l) => (l.id === id ? { ...l, ...patch(l) } : l)),
    }));
}

export function setActiveLayer(id: string) {
    const current = get(scene);
    if (current.activeId === id || !current.layers.some((l) => l.id === id)) return;
    scene.set(activate(current, id));
}

export function setActiveModel(entry: Live2DModelIndex, variant: string) {
    patchLayer(get(scene).activeId, () => ({ entry, variant, snapshot: undefined }));
}

/**
 * Fill the active layer if it has no model or else add a new one in front
 */
export function addLayer(entry: Live2DModelIndex | null = null, variant = '') {
    const current = get(scene);
    if (!current.layers.find((l) => l.id === current.activeId)?.entry) {
        if (entry) setActiveModel(entry, variant);
        return;
    }
    scene.set(insertActive(current, createLayer({ entry, variant }), current.layers.length));
}

export function duplicateActiveLayer(snapshot?: Live2DLayerSnapshot) {
    const current = get(scene);
    const index = current.layers.findIndex((l) => l.id === current.activeId);
    const source = current.layers[index];
    if (!source?.entry) return;
    const copy = createLayer({ entry: source.entry, variant: source.variant, snapshot });
    scene.set(insertActive(current, copy, index + 1));
}

export function removeLayer(id: string) {
    const { layers, activeId } = get(scene);
    const index = layers.findIndex((l) => l.id === id);
    if (index < 0 || layers.length <= 1) return;

    const remaining = layers.toSpliced(index, 1);
    scene.set({ layers: remaining, activeId: activeId === id ? remaining[Math.max(0, index - 1)].id : activeId });
}

export function moveLayer(id: string, index: number) {
    const current = get(scene);
    const from = current.layers.findIndex((l) => l.id === id);
    const to = Math.max(0, Math.min(current.layers.length - 1, index));
    if (from < 0 || from === to) return;
    scene.set({ ...current, layers: current.layers.toSpliced(from, 1).toSpliced(to, 0, current.layers[from]) });
}

export function toggleLayerVisible(id: string) {
    patchLayer(id, (layer) => ({ visible: !layer.visible }));
}

export function reloadLayer(id: string) {
    patchLayer(id, (layer) => ({ revision: layer.revision + 1, snapshot: undefined }));
}
