<script lang="ts">
    import { Checkbox } from '#lib/components/ui/checkbox/index.ts';

    let {
        label,
        checked = $bindable(false),
        onCheckedChange,
    }: {
        label: string;
        checked?: boolean;
        onCheckedChange?: (checked: boolean) => void;
    } = $props();
</script>

<label class="group/checkbox flex cursor-pointer items-center gap-3">
    <Checkbox
        bind:checked
        {onCheckedChange}
        class="group-hover/checkbox:data-[state=unchecked]:border-accent group-hover/checkbox:data-[state=unchecked]:bg-accent/10 transition"
    />
    <span class="text-foreground text-sm">{label}</span>
</label>
