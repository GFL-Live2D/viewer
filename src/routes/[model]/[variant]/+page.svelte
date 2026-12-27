<script lang="ts">
    import type { PageData } from './$types';
    import SingleModelPage from '#lib/components/SingleModelPage.svelte';

    let { data }: { data: PageData } = $props();
</script>

<SingleModelPage {data} />
