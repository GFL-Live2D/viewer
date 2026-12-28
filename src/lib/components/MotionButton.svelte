<script lang="ts">
    let {
        label,
        title = label,
        isPlaying = false,
        hasAudio = false,
        onclick,
    }: {
        label: string;
        title?: string;
        isPlaying?: boolean;
        hasAudio?: boolean;
        onclick: () => void;
    } = $props();
</script>

<button
    {onclick}
    {title}
    class={[
        'rounded border px-3 py-2 text-xs font-medium transition',
        isPlaying
            ? 'border-accent bg-accent text-accent-foreground shadow-lg'
            : 'border-border text-foreground-secondary hover:border-accent hover:bg-background-tertiary hover:text-foreground',
        !isPlaying && (hasAudio ? 'bg-accent/10' : 'bg-background-secondary/30'),
    ]}
>
    <span class="block truncate">{label}</span>
</button>
