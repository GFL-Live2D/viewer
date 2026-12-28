<script lang="ts">
    import MotionButton from '#lib/components/MotionButton.svelte';
    import type { Live2DController } from '#lib/live2d/Live2DController.svelte.ts';

    let {
        controller = $bindable<Live2DController>(),
        onPlayMotion,
    }: {
        controller: Live2DController;
        onPlayMotion: (group: string, index: number) => void;
    } = $props();
</script>

{#if controller?.state.motionGroups?.length}
    <div class="grid grid-cols-2 gap-2">
        {#each controller.state.motionGroups as group}
            {#each controller.getMotionVariants(group) || [] as variant}
                <MotionButton
                    label={variant.label}
                    onclick={() => onPlayMotion(group, variant.index)}
                    isPlaying={controller.state.currentMotionGroup === group &&
                        controller.state.currentMotionIndex === variant.index &&
                        controller.state.isMotionPlaying}
                    hasAudio={!!controller.state.groupAudioState?.[`${group}:${variant.index}`]}
                />
            {/each}
        {/each}
    </div>
{/if}
