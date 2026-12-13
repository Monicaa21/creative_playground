<script lang="ts">
  import { templates } from '#lib/features/design-library/templates.ts';
  import TemplateCard from '#lib/features/design-library/TemplateCard.svelte';
</script>

<div class="page">
  <div class="header-text">
    <h1>Design Library</h1>
    <p>Choose a mini template, then color it yourself in a claymorphism style</p>
  </div>

  <div class="mx-auto grid w-full max-w-6xl grid-cols-[repeat(auto-fit,minmax(min(100%,28rem),1fr))] gap-x-8 gap-y-8 p-2 sm:p-6">
    {#each templates as template (template.id)}
      <TemplateCard {template} />
    {/each}
  </div>
</div>
