<script lang="ts">
  import { resolve } from '$app/paths';
  import type { Template, ThemeColors } from '../../types';
  import { palettes } from '../color-studio/palette';
  import TemplatePreview from './TemplatePreview.svelte';
  import { readableOn } from './color-utils';
  import { contrastRatio, paletteToTheme, slots, themeToCss } from './theme';
  import '../../styles/design-library.css';

  let { template }: { template: Template } = $props();

  // Fungsi (bukan nilai langsung) supaya jelas: ini sengaja hanya mengambil nilai awal.
  // Pergantian template ditangani oleh {#key} di halaman.
  const startColors = (): ThemeColors => ({ ...template.defaults });

  let colors = $state<ThemeColors>(startColors());
  let copied = $state(false);

  const css = $derived(themeToCss(colors));
  const textOnBg = $derived(contrastRatio(colors.text, colors.bg));
  const textOnSurface = $derived(contrastRatio(colors.text, colors.surface));
  // teks tombol dipilih otomatis (putih/gelap), jadi yang dicek: seberapa jelas hasilnya di atas Primary
  const textOnPrimary = $derived(contrastRatio(readableOn(colors.primary), colors.primary));

  async function copyCss() {
    await navigator.clipboard.writeText(css);
    copied = true;
    setTimeout(() => (copied = false), 1500);
  }
</script>

{#snippet check(label: string, ratio: number)}
  <li class:ok={ratio >= 4.5}>
    <span>{label}</span>
    <strong>{ratio.toFixed(1)} : 1 · {ratio >= 4.5 ? '✓ Terbaca' : '✗ Kurang jelas'}</strong>
  </li>
{/snippet}

<div class="page">
  <a class="back" href={resolve('/design-library')}>← Back to Design Library</a>

  <div class="header-text">
    <h1>{template.name}</h1>
    <p>{template.description}</p>
  </div>

  <div class="workspace">
    <section class="stage" aria-label="Pratinjau template">
      <TemplatePreview Component={template.component} {colors} />
    </section>

    <aside class="panel clay">
      <h3>Warna</h3>
      <div class="slots">
        {#each slots as slot (slot.key)}
          <label class="slot">
            <input
              type="color"
              class="swatch clay clay-sm clay-circle"
              style="--clay: {colors[slot.key]}"
              bind:value={colors[slot.key]}
              aria-label="Warna {slot.label}"
            />
            <span class="slot-text">
              <strong>{slot.label}</strong>
              <small>{slot.hint}</small>
            </span>
            <code>{colors[slot.key]}</code>
          </label>
        {/each}
      </div>

      <h3>Color Studio Palette</h3>
      <div class="palettes">
        {#each palettes as p (p.id)}
          <button
            type="button"
            class="pal clay clay-sm"
            title={p.name}
            aria-label="Pakai palette {p.name}"
            onclick={() => (colors = paletteToTheme(p.colors))}
          >
            {#each p.colors as c (c.hex)}
              <span style="background-color: {c.hex}"></span>
            {/each}
          </button>
        {/each}
      </div>

      <h3>Cek kontras</h3>
      <ul class="checks">
        {@render check('Teks di Background', textOnBg)}
        {@render check('Teks di Surface', textOnSurface)}
        {@render check('Teks di tombol Primary', textOnPrimary)}
      </ul>

      <div class="actions">
        <button type="button" class="clay clay-sm clay-btn clay-primary" onclick={copyCss}>
          {copied ? 'Tersalin ✓' : 'Salin CSS'}
        </button>
        <button type="button" class="clay clay-sm clay-btn" onclick={() => (colors = startColors())}>
          Reset
        </button>
      </div>

      <details>
        <summary>Lihat CSS-nya</summary>
        <pre>{css}</pre>
      </details>

    </aside>
  </div>
</div>

<style>
    .back {
        align-self: flex-start;
        margin-bottom: 1rem;
        color: var(--component-darker);
        font-weight: 500;
    }

    .back:hover {
        text-decoration: underline;
    }

  .workspace { display: grid; gap: 2rem; width: 100%; max-width: 74rem; padding-bottom: 3rem; }
  @media (min-width: 1024px) {
    .workspace { grid-template-columns: minmax(0, 1fr) 21rem; align-items: start; }
    .panel { position: sticky; top: 1rem; }
  }

  .panel { padding: 1.5rem; text-align: left; display: grid; gap: 1rem; }
  .panel h3 { font-size: 1.05rem; margin-top: 0.5rem; }

  .slots { display: grid; gap: 0.9rem; }
  .slot { display: flex; align-items: center; gap: 0.9rem; cursor: pointer; }
  .slot-text { display: grid; flex: 1; line-height: 1.25; }
  .slot-text small { color: var(--text-body); font-size: 0.75rem; }
  .slot code { font-size: 0.75rem; color: var(--text-body); }

  /* input color bawaan browser -> dibuat jadi bola clay */
  .swatch {
    appearance: none;
    -webkit-appearance: none;
    width: 2.6rem;
    height: 2.6rem;
    padding: 0;
    border: 0;
    cursor: pointer;
    flex-shrink: 0;
  }
    .swatch::-webkit-color-swatch-wrapper {
        padding: 0;
    }
  .swatch::-webkit-color-swatch { border: 0; opacity: 0; }
  .swatch::-moz-color-swatch { border: 0; opacity: 0; }

  .palettes { display: grid; grid-template-columns: repeat(2, 1fr); gap: 0.9rem; }
  .pal { display: flex; height: 2.2rem; padding: 0; border: 0; overflow: hidden; cursor: pointer; }
  .pal:hover { transform: translateY(-2px); }
  .pal span { flex: 1; }

  .checks { display: grid; gap: 0.5rem; margin: 0; padding: 0; list-style: none; font-size: 0.82rem; }
  .checks li { display: grid; gap: 0.1rem; }
  .checks strong { color: #b3261e; }
  .checks li.ok strong { color: #1b7f4b; }

  .actions { display: flex; gap: 0.9rem; }
  details { font-size: 0.85rem; }
  summary { cursor: pointer; font-weight: 500; }
  pre { margin: 0.6rem 0 0; padding: 0.8rem; overflow-x: auto; font-size: 0.75rem; border-radius: 0.8rem; background: color-mix(in srgb, var(--main-color) 85%, #000); }

</style>
