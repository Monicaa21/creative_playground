<script lang="ts">
    import { palettes } from '#lib/features/color-studio/palette.ts';
    import PaletteCard from '#lib/features/color-studio/PaletteCard.svelte';
</script>

<div class="page">
    <div class="header-text">
        <h1>Color Studio</h1>
        <p>Explore beautiful color combinations and discover the perfect palette to bring your creative ideas to life</p>
    </div>

    <div class="grid w-full grid-cols-[repeat(auto-fit,minmax(20rem,24rem))] justify-center gap-6 p-6">
        {#each palettes as palette (palette.id)}
        <PaletteCard {palette} />
        {/each}
    </div>
</div>