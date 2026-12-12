<script lang="ts">
  import { Badge } from 'flowbite-svelte';
  import { resolve } from '$app/paths';
  import type { Template } from '../../types';
  import TemplatePreview from './TemplatePreview.svelte';
  import '../../styles/design-library.css';

  let { template }: { template: Template } = $props();
</script>

<a class="tcard clay" href={resolve('/design-library/[id]', { id: template.id })}>
  <!-- thumbnail: template asli diperkecil -->
  <div class="thumb" aria-hidden="true" inert>
    <div class="thumb-inner">
      <TemplatePreview Component={template.component} colors={template.defaults} />
    </div>
  </div>

  <div class="body">
    <div class="title-row">
      <h3>{template.name}</h3>
      <Badge>{template.level}</Badge>
    </div>
    <p>{template.description}</p>
    <div class="tags">
      {#each template.tags as tag (tag)}
        <span>#{tag}</span>
      {/each}
    </div>
  </div>
</a>

<style>
  
</style>
