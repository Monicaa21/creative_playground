<script lang="ts">
  import { templates } from '#lib/features/design-library/templates.ts';
  import TemplateCard from '#lib/features/design-library/TemplateCard.svelte';
</script>

<div class="page">
  <div class="header-text">
    <h1>Design Library</h1>
    <p>Choose a mini template, then color it yourself in a claymorphism style</p>
  </div>

  <div class="grid-cols-[repeat(auto-fit,minmax(min(20rem,100%),24rem))] justify-center gap-8 p-2 sm:p-6">
    {#each templates as template (template.id)}
      <TemplateCard {template} />
    {/each}
  </div>
</div>
