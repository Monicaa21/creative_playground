<script lang="ts">
  import { resolve } from '$app/paths';
  import { goto } from '$app/navigation';
  import { api, ApiError } from '#lib/api.ts';
  import type { Template, ThemeColors } from '../../types';
  import { palettes } from '../color-studio/palette';
  import TemplatePreview from './TemplatePreview.svelte';
  import { readableOn } from './color-utils';
  import { contrastRatio, paletteToTheme, slots, themeToCss } from './theme';
  import '../../styles/design-library.css';

  let {
    template,
    favoriteId: initialFavoriteId = null,
    initialColors = null
  }: {
    template: Template;
    favoriteId?: string | null;
    initialColors?: ThemeColors | null;
  } = $props();

  // Menyimpan ID favorite yang sedang diedit
  let currentFavoriteId = $state(initialFavoriteId);

  // Menggunakan warna tersimpan jika tersedia
  const startColors = (): ThemeColors => ({
    ...(initialColors ?? template.defaults)
  });

  let colors = $state<ThemeColors>(startColors());

  let copied = $state(false);

    // Save ke backend (tabel favorites)
  let popCount = $state(0);
  let saving = $state(false);
  let saveError = $state('');
  let savedSnapshot = $state(
    initialColors ? JSON.stringify(initialColors) : ''
  );

  // tombol "Saved!" hanya selama warna masih sama persis dengan yang tersimpan
  const isSaved = $derived(savedSnapshot !== '' && savedSnapshot === JSON.stringify(colors));

  
  async function saveDesign() {
    if (saving || isSaved) return;

    saving = true;
    saveError = '';

    try {
      const body = {
        templateId: template.id,
        name: template.name,
        colors: { ...colors }
      };

      if (currentFavoriteId) {
        // Jika membuka desain dari Favorite,
        // perbarui data yang sudah ada.
        await api(`/favorites/${currentFavoriteId}`, {
          method: 'PATCH',
          body
        });
      } else {
        // Jika membuka template baru,
        // buat Favorite baru.
        const result = await api<{ id: string }>('/favorites', {
          method: 'POST',
          body
        });

        // Simpan ID favorite yang baru dibuat.
        currentFavoriteId = result.id;
      }

      savedSnapshot = JSON.stringify(colors);
      popCount += 1;

    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        await goto(resolve('/login'));
        return;
      }

      saveError = err instanceof Error
        ? err.message
        : 'Gagal menyimpan desain';

    } finally {
      saving = false;
    }
  }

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
    <strong>{ratio.toFixed(1)} : 1 · {ratio >= 4.5 ? '✓ Legible' : '✗ Unclear'}</strong>
  </li>
{/snippet}

<div class="page">
  <a class="back" href={resolve('/design-library')}>
  <svg
    viewBox="0 0 100 100"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M 70 15 L 25 50 L 70 85"
      fill="none"
      stroke="#211F45"
      stroke-width="17"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </svg>
 Back to Design Library</a>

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

      <h3>Check contrast</h3>
      <ul class="checks">
        {@render check('Background Text', textOnBg)}
        {@render check('Surface Text', textOnSurface)}
        {@render check('Primary Button Text', textOnPrimary)}
      </ul>

      <div class="actions">
        <!-- Copy CSS Button -->
        <button type="button" class="clay clay-sm clay-btn clay-primary" onclick={copyCss}>
          {copied ? 'Copied ✓' : 'Copy CSS'}
        </button>

        <!-- Reset Button -->
        <button type="button" class="clay clay-sm clay-btn" onclick={() => (colors = startColors())}>
          Reset
        </button>

        <!-- Save Button -->
        <button type="button" class="clay clay-sm clay-btn clay-primary save-btn"
          onclick={saveDesign}
          disabled={saving}
          aria-pressed={isSaved}
        >
          <span>{saving ? 'Saving...' : isSaved ? 'Saved!' : 'Save' }</span>

          {#key popCount}
          <svg
            class="save-icon"
            class:pop-animation={popCount > 0}
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
            fill={isSaved ? '#FFFFFF' : 'none'}
            stroke={isSaved ? '#FFFFFF' : 'currentColor'}
            stroke-width="1.7"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M6 3.5h12v17l-6-4.2-6 4.2v-17Z"/>
          </svg>
          {/key}
        </button>
      </div>

      {#if saveError}
        <p class="save-note save-error">{saveError}</p>
      {:else if isSaved}
        <p class="save-note">
          Design saved.
        </p>
      {/if}

      <details>
        <summary>Show CSS color</summary>
        <pre>{css}</pre>
      </details>

    </aside>
  </div>
</div>

<style>
  .save-note {
    font-size: 0.85rem;
    margin: 0;
  }
  .save-error {
    color: #d33;
  }
</style>