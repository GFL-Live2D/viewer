<script lang="ts">
    import './layout.css';
    import { theme } from '$lib/stores/theme';
    import { DEFAULT_THEME, isEmbed, parseTheme, routeTheme, themeIcon } from '$lib/theme';
    import { URL_PARAM } from '$lib/urlSchema';
    import { page } from '$app/state';

    let { children } = $props();

    let queryTheme = $derived(parseTheme(page.url.searchParams.get(URL_PARAM.theme)));
    let embed = $derived(isEmbed(page.route.id, page.url.searchParams));

    $effect(() => {
        if (queryTheme && !embed) theme.set(queryTheme);
    });

    let active = $derived(
        embed ? (queryTheme ?? routeTheme(page.route.id) ?? DEFAULT_THEME) : $theme,
    );

    $effect(() => {
        document.documentElement.dataset.theme = active;
        const icon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
        if (icon) icon.href = themeIcon(active);
    });
</script>

<div class="app">
    {@render children()}
</div>

<style>
    :global(body, html) {
        margin: 0;
        padding: 0;
        overflow: hidden;
    }

    .app {
        width: 100vw;
        height: 100vh;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
    }
</style>
