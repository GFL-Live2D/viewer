<script lang="ts">
    import { modelNames } from '#lib/stores/gun-page.ts';
    import { activeLayer, layers } from '#lib/stores/layers.ts';

    let name = $derived.by(() => {
        const entry = $activeLayer.entry;
        return $layers.length > 1 && entry ? $modelNames[entry.id] || entry.code : '';
    });
</script>

<!--
@component
Shows the active model's name on small screens when there are several layers.
-->
<span class="text-foreground min-w-0 flex-1 truncate text-xs font-normal 2xl:invisible" title={name || undefined}
    >{name}</span
>
