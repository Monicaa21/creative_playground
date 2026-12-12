<script lang="ts">
  const plans = [
    { name: 'Starter', price: 'Gratis', unit: '', featured: false, cta: 'Coba dulu',
      features: ['3 template', 'Palette dasar', 'Komunitas'] },
    { name: 'Pro', price: '49rb', unit: '/month', featured: true, cta: 'Pilih Pro',
      features: ['Semua template', 'Semua palette', 'Ekspor CSS', 'Prioritas bantuan'] },
    { name: 'Team', price: '129rb', unit: '/month', featured: false, cta: 'Contact Us',
      features: ['Sampai 10 anggota', 'Library bersama', 'Semua fitur Pro'] }
  ];
</script>

<div class="pr">
  <header class="pr-head">
    <span class="clay clay-sm clay-pill clay-accent clay-badge">Price</span>
    <h2>Pilih paket yang pas</h2>
    <p class="muted">Tanpa biaya tersembunyi, janji.</p>
  </header>

  <div class="pr-grid">
    {#each plans as plan (plan.name)}
      <article class="pr-card clay" class:clay-primary={plan.featured} class:featured={plan.featured}>
        {#if plan.featured}
          <span class="pr-flag clay clay-sm clay-pill clay-accent clay-badge">Popular</span>
        {/if}
        <h3>{plan.name}</h3>
        <p class="pr-price">
          <strong>{plan.price}</strong><small>{plan.unit}</small>
        </p>
        <ul>
          {#each plan.features as feature (feature)}
            <li><span aria-hidden="true">✓</span> {feature}</li>
          {/each}
        </ul>
        <button type="button" class="clay clay-btn" class:clay-primary={!plan.featured}>
          {plan.cta}
        </button>
      </article>
    {/each}
  </div>
</div>

<style>
  .pr { display: grid; gap: 2rem; }
  .pr-head { display: grid; justify-items: center; gap: 0.7rem; text-align: center; }
  .pr-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(11rem, 1fr));
    gap: 1.6rem;
    align-items: center;
  }
  .pr-card { position: relative; display: grid; gap: 1rem; padding: 1.7rem 1.4rem; }
  .pr-card.featured { transform: scale(1.05); }
  .pr-flag { position: absolute; top: -0.9rem; right: 1rem; }
  .pr-price { display: flex; align-items: baseline; gap: 0.2rem; }
  .pr-price strong { font-family: var(--header); font-size: 2rem; }
  .pr-price small { opacity: 0.7; }
  ul { display: grid; gap: 0.5rem; margin: 0; padding: 0; list-style: none; font-size: 0.92rem; }
  li span { font-weight: 700; margin-right: 0.3rem; opacity: 0.85; }
</style>
