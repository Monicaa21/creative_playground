<div class="lm">
  <nav class="lm-nav clay clay-pill">
    <span class="lm-logo">☁️ Puffy</span>
    <div class="lm-links tpl-hide-sm">
      <span>Fitur</span>
      <span>Harga</span>
      <span>Kontak</span>
    </div>
    <button type="button" class="clay clay-sm clay-btn clay-primary">Masuk</button>
  </nav>

  <header class="lm-hero">
    <span class="clay clay-sm clay-pill clay-accent clay-badge">✨ Baru: versi 2.0</span>
    <h1>Bikin tampilan website yang lucu dan gemes</h1>
    <p class="muted">
      Belajar warna, bentuk, dan bayangan dengan cara yang menyenangkan. Tanpa ribet, tanpa pusing.
    </p>
    <div class="lm-actions">
      <button type="button" class="clay clay-btn clay-primary">Mulai sekarang</button>
      <button type="button" class="clay clay-btn">Pelajari dulu</button>
    </div>
  </header>

  <section class="lm-features">
    <article class="lm-card clay">
      <div class="lm-icon clay clay-sm clay-circle clay-accent">🎨</div>
      <h3>Warna</h3>
      <p class="muted">Palette siap pakai untuk berbagai suasana.</p>
    </article>
    <article class="lm-card clay">
      <div class="lm-icon clay clay-sm clay-circle clay-accent">🧩</div>
      <h3>Template</h3>
      <p class="muted">Komponen mini yang bisa kamu otak-atik.</p>
    </article>
    <article class="lm-card clay">
      <div class="lm-icon clay clay-sm clay-circle clay-accent">🚀</div>
      <h3>Cepat</h3>
      <p class="muted">Salin CSS-nya, langsung pakai di projectmu.</p>
    </article>
  </section>
</div>

<style>
  .lm { display: grid; gap: 2.2rem; }
  .lm-nav {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    padding: 0.7rem 0.8rem 0.7rem 1.5rem;
  }
  .lm-logo { font-family: var(--header); font-weight: 600; font-size: 1.2rem; }
  .lm-links { display: flex; gap: 1.5rem; font-size: 0.9rem; opacity: 0.8; }
  .lm-hero {
    display: grid;
    justify-items: center;
    gap: 1rem;
    text-align: center;
    padding: 0.5rem 0;
  }
  .lm-hero p { max-width: 34rem; }
  .lm-actions { display: flex; flex-wrap: wrap; justify-content: center; gap: 1.2rem; margin-top: 0.5rem; }
  .lm-features { display: grid; grid-template-columns: repeat(auto-fit, minmax(10rem, 1fr)); gap: 1.5rem; }
  .lm-card { padding: 1.5rem; display: grid; gap: 0.6rem; justify-items: start; }
  .lm-icon { width: 3rem; height: 3rem; display: grid; place-items: center; font-size: 1.3rem; }
</style>
