<script lang="ts">
  import type { Palette, ThemeColors } from '../../types';
  import { palettes } from '../color-studio/palette';
  import { paletteToTheme, themeVars } from '../design-library/theme';
  import { templates } from '../design-library/templates';

  // Warna bawaan K-Craft
  const brand: ThemeColors = {
    bg: '#dfdfe9',
    surface: '#ebebf5',
    primary: '#896cf1',
    accent: '#ffb454',
    text: '#201f46'
  };
  const brandSwatch = [brand.surface, brand.primary, brand.accent, brand.text];

  let colors = $state<ThemeColors>({ ...brand });
  let activeId = $state('brand');

  function pick(palette: Palette) {
    colors = paletteToTheme(palette.colors);
    activeId = palette.id;
  }

  function reset() {
    colors = { ...brand };
    activeId = 'brand';
  }
</script>

<!-- themeVars() mengubah 5 warna jadi CSS variable --c-*, semua clay di dalamnya ikut berubah -->
<div class="home-play" style={themeVars(colors)}>
  <span class="home-orb home-orb-1 clay clay-circle clay-primary" aria-hidden="true"></span>
  <span class="home-orb home-orb-2 clay clay-circle clay-accent" aria-hidden="true"></span>

  <div class="home-stage">
    <div class="home-demo clay">
      <div class="home-demo-head">
        <div class="home-avatar clay clay-sm clay-circle clay-accent" aria-hidden="true">☁️</div>
        <div class="home-demo-title">
          <h3>Puffy Card</h3>
          <p>Every color here is live</p>
        </div>
        <span class="clay clay-sm clay-pill clay-primary clay-badge">Live</span>
      </div>

      <div class="home-stats">
        <div class="home-stat clay clay-sm clay-inset">
          <strong>{palettes.length}</strong><span>Palettes</span>
        </div>
        <div class="home-stat clay clay-sm clay-inset">
          <strong>{templates.length}</strong><span>Templates</span>
        </div>
        <div class="home-stat clay clay-sm clay-inset">
          <strong>4</strong><span>Shadows</span>
        </div>
      </div>

      <label class="home-switch">
        <input class="clay clay-inset clay-toggle" type="checkbox" checked />
        <span>Soft mode</span>
      </label>

      <div class="home-demo-actions">
        <button type="button" class="clay clay-btn clay-primary">Looks good</button>
        <button type="button" class="clay clay-btn">Not yet</button>
        <p class="home-hint">button is for demo purposes only</p>
      </div>
    </div>

    <p class="home-hint">Pick a palette and watch the clay recolor itself</p>

    <div class="home-chips">
      <button
        type="button"
        class="home-chip clay clay-sm"
        aria-pressed={activeId === 'brand'}
        aria-label="Use the K-Craft default colors"
        title="K-Craft"
        onclick={reset}
      >
        {#each brandSwatch as hex (hex)}
          <span style="background-color: {hex}"></span>
        {/each}
      </button>

      {#each palettes.slice(0, 7) as palette (palette.id)}
        <button
          type="button"
          class="home-chip clay clay-sm"
          aria-pressed={activeId === palette.id}
          aria-label="Use the {palette.name} palette"
          title={palette.name}
          onclick={() => pick(palette)}
        >
          {#each palette.colors as color (color.hex)}
            <span style="background-color: {color.hex}"></span>
          {/each}
        </button>
      {/each}
    </div>
  </div>
</div>