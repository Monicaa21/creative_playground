<script lang="ts">
  import { resolve } from '$app/paths';
  import { api } from '#lib/api.ts';
  import { auth } from '#lib/auth.svelte.ts';
  import { getTemplate } from '#lib/features/design-library/templates.ts';
  import TemplatePreview from '#lib/features/design-library/TemplatePreview.svelte';
  import type { ThemeColors } from '#lib/types.ts';
  import '#lib/styles/design-library.css';

  type Favorite = {
    id: string;
    templateId: string;
    name: string;
    colors: ThemeColors;
    createdAt: string;
  };

  let items = $state<Favorite[]>([]);
  let loading = $state(false);
  let error = $state('');

  async function loadItems() {
    loading = true;
    error = '';
    try {
      items = await api<Favorite[]>('/favorites');
    } catch (err) {
      error = err instanceof Error ? err.message : 'Gagal memuat desain';
    } finally {
      loading = false;
    }
  }

  async function removeItem(id: string) {
    if (!confirm('Are you sure you want to delete this template?')) return;
    try {
      await api(`/favorites/${id}`, { method: 'DELETE' });
      items = items.filter((i) => i.id !== id);
    } catch (err) {
      error = err instanceof Error ? err.message : 'Gagal menghapus desain';
    }
  }

  const formatDate = (iso: string) =>
    new Date(iso).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });

  // jalan setiap status login berubah (buka halaman, login, logout)
  $effect(() => {
    if (auth.user) loadItems();
    else items = [];
  });
</script>

<div class="page">
  <div class="header-text">
    <h1>My Design Creation</h1>
    <p>the result of creating a template with your own colors</p>
  </div>

  {#if !auth.loaded || (auth.user && loading)}
    <p class="muted">Loading...</p>
  {:else if !auth.user}
    <div class="clay empty">
      <p>Login dulu untuk melihat desain yang kamu simpan.</p>
      <a class="clay clay-sm clay-btn clay-primary" href={resolve('/login')}>Log In</a>
    </div>
  {:else if error}
    <p class="err">{error}</p>
  {:else if items.length === 0}
    <div class="clay empty">
      <p>Belum ada desain tersimpan.</p>
      <a class="clay clay-sm clay-btn clay-primary" href={resolve('/design-library')}>
        Buka Design Library
      </a>
    </div>
  {:else}
    <div
      class="grid w-full grid-cols-[repeat(auto-fit,minmax(20rem,24rem))] justify-center gap-8 p-6"
    >
      {#each items as item (item.id)}
        {@const tpl = getTemplate(item.templateId)}
        <div class="tcard clay">
          <div class="thumb" aria-hidden="true" inert>
            {#if tpl}
              <div class="thumb-inner">
                <TemplatePreview Component={tpl.component} colors={item.colors} />
              </div>
            {:else}
              <p class="muted gone">Template sudah tidak tersedia</p>
            {/if}
          </div>

          <div class="body">
            <div class="title-row">
              <h3>{item.name}</h3>
              <small class="muted">{formatDate(item.createdAt)}</small>
            </div>

            <div class="dots" aria-label="Warna desain">
              {#each Object.values(item.colors) as c, i (i)}
                <span class="dot" style="background-color: {c}" title={c}></span>
              {/each}
            </div>

            <div class="row-actions">
              {#if tpl}
                <a class="clay clay-sm clay-btn" href={`${resolve('/design-library/[id]', { id: item.templateId })}?favoriteId=${encodeURIComponent(item.id)}`}>
                  Buka template
                </a>
              {/if}
              <button type="button" class="clay clay-sm clay-btn" onclick={() => removeItem(item.id)}>
                Hapus
              </button>
            </div>
          </div>
        </div>
      {/each}
    </div>
  {/if}
</div>

<style>
  .empty {
    display: grid;
    gap: 1rem;
    justify-items: center;
    padding: 2rem 2.5rem;
  }
  .err {
    color: #d33;
  }
  .gone {
    display: grid;
    place-items: center;
    height: 100%;
  }
  .dots {
    display: flex;
    gap: 0.5rem;
  }
  .dot {
    width: 1.4rem;
    height: 1.4rem;
    border-radius: 50%;
    border: 2px solid rgba(255, 255, 255, 0.8);
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.2);
  }
  .row-actions {
    display: flex;
    gap: 0.8rem;
    margin-top: 0.4rem;
  }
</style>