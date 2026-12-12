<script lang="ts">
  import type { Palette } from '../../types';
  import '../../styles/color-studio.css';

  let { palette }: { palette: Palette } = $props();

  let copied = $state('');

  async function copyHex(hex: string) {
    await navigator.clipboard.writeText(hex);
    copied = hex;
    setTimeout(() => (copied = ''), 1500);
  }
</script>

<article class="palette-card clay clay-lift">
  <!-- Satu blok clay berisi semua warna (tanpa jarak antar warna) -->
  <div class="palette-swatches clay clay-sm">
    {#each palette.colors as color (color.hex)}
      <button
        type="button"
        class="palette-swatch"
        class:copied={copied === color.hex}
        style="background-color: {color.hex}"
        onclick={() => copyHex(color.hex)}
        aria-label="Salin {color.name} {color.hex}"
        title={color.name}
      >
        <span class="palette-hex">{copied === color.hex ? 'Copied!' : color.hex}</span>
      </button>
    {/each}
  </div>

  <div class="palette-info">
    <h3 class="text-2xl font-semibold">{palette.name}</h3>

    <div class="palette-occasions">
      {#each palette.occasion as item (item)}
        <span class="clay clay-sm clay-pill clay-primary clay-badge">{item}</span>
      {/each}
    </div>

    {#if palette.description}
      <p>{palette.description}</p>
    {/if}
  </div>
</article>