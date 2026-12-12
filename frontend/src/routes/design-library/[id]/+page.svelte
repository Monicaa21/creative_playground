<script lang="ts">
  import type { PageProps } from './$types';
  import TemplateEditor from '#lib/features/design-library/TemplateEditor.svelte';

  let { data }: PageProps = $props();
</script>

<!-- {#key}: pindah template => editor dibuat ulang, warna kembali ke default template baru -->
{#key data.template.id}
  <TemplateEditor template={data.template} />
{/key}
