<script lang="ts">
  import { onMount } from 'svelte';
  import { page } from '$app/state';
  import { api } from '#lib/api.ts';
  import type { PageProps } from './$types';
  import type { ThemeColors } from '#lib/types.ts';
  import TemplateEditor from '#lib/features/design-library/TemplateEditor.svelte';

  let { data }: PageProps = $props();

  type Favorite = {
    id: string;
    templateId: string;
    name: string;
    colors: ThemeColors;
    createdAt: string;
  };

  let favorite = $state<Favorite | null>(null);
  let favoriteId = $state<string | null>(null);
  let loading = $state(true);
  let loadError = $state('');

  onMount(async () => {
    favoriteId = page.url.searchParams.get('favoriteId');

    // Jika tidak ada favoriteId, berarti user membuka template baru
    if (!favoriteId) {
      loading = false;
      return;
    }

    try {
      favorite = await api<Favorite>(`/favorites/${favoriteId}`);
    } catch (err) {
      loadError = err instanceof Error
        ? err.message
        : 'Gagal memuat desain tersimpan';
    } finally {
      loading = false;
    }
  });
</script>

{#if loading}
  <div class="page">
    <p>Memuat desain...</p>
  </div>
{:else if loadError}
  <div class="page">
    <p class="save-error">{loadError}</p>
  </div>
{:else}
  {#key favorite?.id ?? data.template.id}
    <TemplateEditor
      template={data.template}
      favoriteId={favorite?.id ?? null}
      initialColors={favorite?.colors ?? null}
    />
  {/key}
{/if}

<style>
  .save-error {
    color: #d33;
  }
</style>
