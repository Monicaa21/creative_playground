<script lang="ts">
  import { goto } from '$app/navigation';
  import { resolve } from '$app/paths';

  import { palettes } from '#lib/features/color-studio/palette.ts';
  import { templates } from '#lib/features/design-library/templates.ts';
  import TemplateCard from '#lib/features/design-library/TemplateCard.svelte';
  import HeroPlayground from '#lib/features/home/HeroPlayground.svelte';
  import ClayAnatomy from '#lib/features/home/ClayAnatomy.svelte';

  const features = [
    {
      href: '/color-studio',
      icon: '🎨',
      title: 'Color Studio',
      text: 'Browse hand-picked palettes for weddings, branding, sunsets and more. Click a swatch to copy its hex.',
      soon: false
    },
    {
      href: '/design-library',
      icon: '🧩',
      title: 'Design Library',
      text: 'Start from mini templates, recolor every part, and watch the clay shadows adapt instantly.',
      soon: false
    },
    {
      href: '/my-creation',
      icon: '💾',
      title: 'My Creation',
      text: 'Save your customized designs and come back to them whenever you like.',
      soon: true
    }
  ] as const;
</script>

<svelte:head>
  <title>K-Craft | Learn claymorphism by playing</title>
  <meta
    name="description"
    content="Explore palettes, recolor mini templates, and learn how to build soft claymorphism designs."
  />
</svelte:head>

<div class="home">
  <!-- HERO -->
  <section class="home-hero">
    <div class="home-hero-copy">
      <span class="clay clay-sm clay-pill clay-accent clay-badge">☁️ Learn by playing</span>
      <h1>Make websites that feel <span class="home-mark">squishy</span></h1>
      <p class="home-lead">
        K-Craft helps beginners pick colors, explore templates, and style their own claymorphism
        designs. No jargon, no stress.
      </p>

      <div class="home-actions">
        <button type="button" class="clay clay-btn clay-primary"
          onclick={() => goto(resolve('/design-library'))}>
          Explore Designs
        </button>
        <button type="button" class="clay clay-btn"
          onclick={() => goto(resolve('/color-studio'))}>
          Discover Colors
        </button>
      </div>

      <p class="home-meta">{palettes.length} palettes · {templates.length} templates · copy-paste CSS</p>
    </div>

    <HeroPlayground />
  </section>

  <!-- PENGENALAN FITUR -->
  <section>
    <div class="home-head">
      <h2>Everything a beginner needs</h2>
      <p>Three tools, one soft little workshop.</p>
    </div>

    <div class="home-features">
      {#each features as feature (feature.href)}
        <a class="home-feature clay clay-lift" href={resolve(feature.href)}>
          <div class="home-icon clay clay-sm clay-circle clay-accent" aria-hidden="true">
            {feature.icon}
          </div>
          <h3>{feature.title}</h3>
          <p>{feature.text}</p>
          {#if feature.soon}
            <span class="clay clay-sm clay-pill clay-accent clay-badge">Coming soon</span>
          {:else}
            <span class="clay clay-btn clay-primary">Open</span>
          {/if}
        </a>
      {/each}
    </div>
  </section>

  <!-- 3. ANATOMI CLAY -->
  <section>
    <ClayAnatomy />
  </section>

  <!-- 4. TEMPLATE -->
  <section>
    <div class="home-head">
      <h2>Try a template</h2>
      <p>Open one, change the colors, and copy the CSS into your own project.</p>
    </div>

    <div class="home-grid">
      {#each templates.slice(0, 3) as template (template.id)}
        <TemplateCard {template} />
      {/each}
    </div>

    <div class="home-center">
      <button type="button" class="clay clay-btn"
        onclick={() => goto(resolve('/design-library'))}>
        Browse all templates
      </button>
    </div>
  </section>

  <!-- CTA -->
  <section class="home-cta clay">
    <h2>Ready to craft your own?</h2>
    <p>Pick a palette, recolor a template, and make it yours.</p>
    <button type="button" class="clay clay-btn clay-primary"
      onclick={() => goto(resolve('/color-studio'))}>
      Start with colors
    </button>
  </section>
</div>