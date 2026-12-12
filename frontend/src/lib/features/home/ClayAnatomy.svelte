<script lang="ts">
  // Satu "lapis" = satu box-shadow. Urutannya SAMA dengan .clay di globals.css.
  // Lapis yang dimatikan diganti shadow transparan (bukan dihapus) supaya jumlah
  // dan urutan shadow tetap 4, jadi browser bisa menganimasikannya dengan mulus.
  const layers = [
    {
      id: 'drop',
      label: 'Drop shadow',
      hint: 'Dark shadow falls to the bottom-right, so the shape floats.',
      inset: false,
      css: '10px 10px 24px color-mix(in srgb, var(--_dark) 45%, transparent)',
      short: '10px 10px 24px dark'
    },
    {
      id: 'glow',
      label: 'Light glow',
      hint: 'A pale glow from the top-left, like a window nearby.',
      inset: false,
      css: '-8px -8px 20px color-mix(in srgb, var(--_glow) 85%, transparent)',
      short: '-8px -8px 20px white'
    },
    {
      id: 'shade',
      label: 'Inner shade',
      hint: 'A dark inset on the bottom-right edge makes it feel round.',
      inset: true,
      css: 'inset -6px -6px 14px color-mix(in srgb, var(--_dark) 40%, transparent)',
      short: 'inset -6px -6px 14px dark'
    },
    {
      id: 'shine',
      label: 'Inner shine',
      hint: 'A soft highlight on the top-left makes it glossy.',
      inset: true,
      css: 'inset 6px 6px 14px color-mix(in srgb, var(--_light) 90%, transparent)',
      short: 'inset 6px 6px 14px light'
    }
  ];

  const moods = ['Flat 😐', 'Hmm…', 'Getting there', 'Almost!', 'Clay! ✨'];

  let on = $state<Record<string, boolean>>({ drop: false, glow: false, shade: false, shine: false });

  const count = $derived(layers.filter((l) => on[l.id]).length);

  const shadow = $derived(
    layers.map((l) => (on[l.id] ? l.css : `${l.inset ? 'inset ' : ''}0 0 0 0 transparent`)).join(', ')
  );

  const code = $derived(
    count
      ? `box-shadow:\n  ${layers
          .filter((l) => on[l.id])
          .map((l) => l.short)
          .join(',\n  ')};`
      : 'box-shadow: none;'
  );
</script>

<div class="home-anatomy">
  <div class="home-anatomy-copy">
    <h2>Four shadows. That's the whole trick.</h2>
    <p>
      Claymorphism looks complicated, but it is just four stacked shadows on a very round shape.
      Switch them on one by one and see what each does.
    </p>

    <div class="home-layers">
      {#each layers as layer (layer.id)}
        <label class="home-layer">
          <input class="clay clay-inset clay-toggle" type="checkbox" bind:checked={on[layer.id]} />
          <span>
            <strong>{layer.label}</strong>
            <small>{layer.hint}</small>
          </span>
        </label>
      {/each}
    </div>

    <p class="home-note">
      One more ingredient: a big <code>border-radius</code>. Every shadow is mixed from the
      element's own color, so when the color changes, the shadows follow.
    </p>
  </div>

  <div class="home-anatomy-stage clay clay-inset">
    <div class="home-blob clay clay-primary" style:box-shadow={shadow}>
      {moods[count]}
    </div>
    <pre class="home-code">{code}</pre>
  </div>
</div>