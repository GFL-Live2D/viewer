import { derived, writable } from 'svelte/store';
import { browser } from '$app/env';
import { SORT_BY_STORAGE_KEY, parseSortBy, type SortBy } from '#lib/sortBy.ts';
import { activeLayer } from '#lib/stores/layers.ts';

export const selectedCharacterEntry = derived(activeLayer, ($layer) => $layer.entry);
export const selectedModel = derived(activeLayer, ($layer) => $layer.entry?.id ?? '');
export const selectedVariant = derived(activeLayer, ($layer) => $layer.variant);

export const preferredVariantKind = writable<'normal' | 'damaged'>('normal');

export const filteredModels = writable<any[]>([]);
export const modelNames = writable<Record<string, string>>({});
export const variantsByModel = writable<Record<string, string[]>>({});

export const subdomainMode = writable<boolean>(false);
export const subdomain = writable<string>('');

function createSortByStore() {
    const initial = parseSortBy(browser ? localStorage.getItem(SORT_BY_STORAGE_KEY) : null);

    const { subscribe, set, update } = writable<SortBy>(initial);

    function persist(value: SortBy) {
        if (browser) localStorage.setItem(SORT_BY_STORAGE_KEY, value);
    }

    return {
        subscribe,
        set: (value: SortBy) => {
            persist(value);
            set(value);
        },
        update: (updater: (value: SortBy) => SortBy) => {
            update((current) => {
                const next = updater(current);
                persist(next);
                return next;
            });
        },
    };
}

export type ListDensity = 'list' | 'table';

const LIST_DENSITY_STORAGE_KEY = 'gfl:list-density';

function createListDensityStore() {
    const stored = browser ? localStorage.getItem(LIST_DENSITY_STORAGE_KEY) : null;
    const initial = stored === 'table' || stored === 'list' ? stored : null;
    const { subscribe, set } = writable<ListDensity | null>(initial);

    return {
        subscribe,
        set: (value: ListDensity) => {
            if (browser) localStorage.setItem(LIST_DENSITY_STORAGE_KEY, value);
            set(value);
        },
    };
}

export const searchQuery = writable<string>('');
export const sortBy = createSortByStore();
export const listDensity = createListDensityStore();
export const filterDuplicates = writable<boolean>(true);
export const decensor = writable<boolean>(false);
export const isCaptionDetached = writable<boolean>(false);

export const uiState = writable({
    isLeftPanelOpen: true,
    isAllPanelsExpanded: true,
    isParametersPanelOpen: true,
    hideUI: false,
    isLayersOpen: false,
});

export const viewerPreferences = writable({
    renderCaptionsOnCanvas: false,
    followParameterValues: false,
    focusWeight: 3,
    isAlwaysFocus: false,
    showHitboxDebug: false,
    useCustomInitialPositioning: true,
});
