<form class="lg clay" onsubmit={(e) => e.preventDefault()}>
  <div class="lg-logo clay clay-circle clay-accent">🔐</div>

  <div class="lg-head">
    <h2>Welcome!</h2>
    <p class="muted">Log in to continue learning design</p>
  </div>

  <label class="lg-field">
    <span>Email</span>
    <input class="clay clay-inset clay-input" type="email" placeholder="Ex: monica@gmail.com" />
  </label>

  <label class="lg-field">
    <span>Password</span>
    <input class="clay clay-inset clay-input" type="password" placeholder="••••••••" />
  </label>

  <div class="lg-row">
    <label class="lg-remember">
      <input class="clay clay-inset clay-toggle" type="checkbox" />
      <span>Remember me</span>
    </label>
    <span class="lg-link">Forgot password?</span>
  </div>

  <button type="submit" class="clay clay-btn clay-primary">Log In</button>

  <div class="lg-divider"><span>or</span></div>

  <div class="lg-social">
    <button type="button" class="clay clay-sm clay-btn">Google</button>
    <button type="button" class="clay clay-sm clay-btn">GitHub</button>
  </div>
</form>

<style>
  .lg {
    display: grid;
    gap: 1.1rem;
    max-width: 24rem;
    margin-inline: auto;
    padding: clamp(1.25rem, 5vw, 2rem);
  }

  .lg-logo {
    width: 4.2rem;
    height: 4.2rem;
    display: grid;
    place-items: center;
    font-size: 1.8rem;
    justify-self: center;
  }
  
  .lg-head {
    display: grid;
    gap: 0.3rem;
    text-align: center;
  }
  
  .lg-field {
    display: grid;
    gap: 0.45rem;
    font-size: 0.9rem;
    font-weight: 500;
  }
  
  .lg-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    font-size: 0.85rem;
    flex-wrap: wrap;
  }
  
  .lg-remember {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    cursor: pointer;
  }
  
  .lg-link {
    color: var(--c-primary);
    font-weight: 500;
  }
  
  .lg-divider {
    display: flex;
    align-items: center;
    gap: 0.8rem;
    font-size: 0.8rem;
    opacity: 0.6;
  }
  
  .lg-divider::before, .lg-divider::after {
    content: '';
    flex: 1;
    height: 2px;
    border-radius: 2px;
    background: currentColor;
    opacity: 0.25;
  }
  
  .lg-social {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1rem;
  }
</style>
